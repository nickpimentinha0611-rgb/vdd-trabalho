(function () {
  'use strict';

  var Analyzer = window.VitrineScout.Analyzer;
  var Data = window.VitrineScout.Data;
  var Preview = window.VitrineScout.Preview;

  var STORAGE_SAVED = 'vitrinescout_saved_v1';
  var STORAGE_OVERRIDES = 'vitrinescout_overrides_v1';
  var STORAGE_LAST_QUERY = 'vitrinescout_last_query_v1';

  var PIPELINE_STAGES = [
    { id: 'novo', label: 'Novo' },
    { id: 'verificado', label: 'Sem site confirmado' },
    { id: 'contatado', label: 'Mensagem enviada' },
    { id: 'negociando', label: 'Negociando' },
    { id: 'fechado', label: 'Fechado' },
    { id: 'descartado', label: 'Descartado' }
  ];

  var CHECKLIST_ITEMS = [
    { key: 'whatsappFlow', label: 'Atende ou fecha pedidos pelo WhatsApp' },
    { key: 'localAudience', label: 'Depende de clientes locais / bairro' },
    { key: 'hasPhotosReady', label: 'Já tem fotos prontas ou Instagram ativo' },
    { key: 'needsEcommerce', label: 'Precisa de e-commerce com pagamento online' },
    { key: 'needsInventory', label: 'Precisa de estoque em tempo real (ERP/PDV)' },
    { key: 'needsLogin', label: 'Precisa de área de login do cliente' },
    { key: 'isChain', label: 'É rede grande ou franquia' }
  ];

  var state = {
    activeTab: 'explorar',
    stores: [],
    filteredStores: [],
    loading: false,
    hasSearched: false,
    location: null,
    sourceLabel: 'OpenStreetMap',
    filterStatus: 'all',
    filterOnlySimple: false,
    filterOnlyPhone: false,
    filterHideChains: false,
    filterText: '',
    sortBy: 'opportunity',
    selectedId: null,
    activePitchTone: 'direto',
    funnelFilter: 'all',
    saved: purgeDemoEntries(loadJson(STORAGE_SAVED, {})),
    overrides: loadJson(STORAGE_OVERRIDES, {}),
    map: null,
    markersLayer: null,
    markersById: {},
    previewConfig: null,
    previewHtml: ''
  };

  function purgeDemoEntries(savedObj) {
    if (!savedObj || typeof savedObj !== 'object') return {};
    var cleaned = {};
    var changed = false;
    Object.keys(savedObj).forEach(function (key) {
      var entry = savedObj[key];
      if (!entry || !entry.store || entry.store.isDemo || String(key).indexOf('demo-') === 0) {
        changed = true;
        return;
      }
      cleaned[key] = entry;
    });
    if (changed) saveJson(STORAGE_SAVED, cleaned);
    return cleaned;
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    var wrap = document.getElementById('toast-container');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 3000);
  }

  function getStatusMeta(status, isVerified) {
    if (status === 'none') {
      return {
        cls: 'badge-rose',
        label: isVerified ? 'Sem site confirmado' : 'Sem site no OSM',
        short: 'Sem site'
      };
    }
    if (status === 'social') {
      return { cls: 'badge-amber', label: 'Só rede social', short: 'Só social' };
    }
    return { cls: 'badge-sky', label: 'Com site', short: 'Com site' };
  }

  function getVerdictMeta(verdict) {
    if (verdict === 'simple') {
      return { cls: 'badge-emerald', scoreCls: 'score-simple', label: 'Site simples ideal' };
    }
    if (verdict === 'viable') {
      return { cls: 'badge-amber', scoreCls: 'score-viable', label: 'Institucional enxuto' };
    }
    return { cls: 'badge-slate', scoreCls: 'score-complex', label: 'Escopo complexo' };
  }

  function getStageLabel(stageId) {
    var found = PIPELINE_STAGES.find(function (s) { return s.id === stageId; });
    return found ? found.label : 'Novo';
  }

  function applyOverride(store) {
    var ov = state.overrides[store.id];
    var merged = Object.assign({}, store);
    if (ov && ov.status) {
      merged.status = ov.status;
      merged.manualVerified = true;
    }
    var customChecklist = ov && ov.checklist ? ov.checklist : undefined;
    merged.analysis = Analyzer.analyzeStore(merged, customChecklist);
    return merged;
  }

  function findStoreById(id) {
    var found = state.stores.find(function (s) { return s.id === id; });
    if (found) return found;
    if (state.saved[id]) return applyOverride(state.saved[id].store);
    return null;
  }

  function initSelects() {
    var catSelect = document.getElementById('search-category');
    catSelect.innerHTML = Data.CATEGORIES.map(function (c) {
      return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.label) + '</option>';
    }).join('');

    var profileSelect = document.getElementById('m-profile');
    var keys = Object.keys(Analyzer.CATEGORY_PROFILES);
    profileSelect.innerHTML = keys.map(function (key) {
      var p = Analyzer.CATEGORY_PROFILES[key];
      return '<option value="' + escapeHtml(key) + '"' + (key === 'barbearia' ? ' selected' : '') + '>' + escapeHtml(p.label) + '</option>';
    }).join('');

    var lastQuery = loadJson(STORAGE_LAST_QUERY, '');
    if (lastQuery) {
      document.getElementById('search-query').value = lastQuery;
    }
  }

  /* TABS */
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === 'tab-' + tabId);
    });
    if (tabId === 'explorar' && state.map) {
      setTimeout(function () { state.map.invalidateSize(); }, 60);
    }
    if (tabId === 'analisar') {
      renderManualPreview();
    }
    if (tabId === 'funil') {
      renderFunnel();
    }
  }

  function setBanner(type, html) {
    var banner = document.getElementById('source-banner');
    if (!html) {
      banner.hidden = true;
      banner.innerHTML = '';
      return;
    }
    banner.hidden = false;
    banner.className = 'notice-banner ' + type;
    banner.innerHTML = html;
  }

  /* MAP */
  function initMap() {
    var container = document.getElementById('map-container');
    var fallback = document.getElementById('map-fallback');
    if (typeof window.L === 'undefined') {
      fallback.hidden = false;
      return;
    }
    fallback.hidden = true;
    state.map = window.L.map(container, {
      zoomControl: true,
      scrollWheelZoom: false
    }).setView([-14.235, -51.925], 4);

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(state.map);

    state.markersLayer = window.L.layerGroup().addTo(state.map);
  }

  function updateMapMarkers(shouldFitBounds) {
    if (!state.map || !state.markersLayer) return;
    state.markersLayer.clearLayers();
    state.markersById = {};
    var bounds = [];

    state.filteredStores.forEach(function (store) {
      if (!store.lat || !store.lon) return;
      var activeCls = state.selectedId === store.id ? ' active' : '';
      var icon = window.L.divIcon({
        className: 'custom-pin',
        html: '<div class="pin-dot ' + store.status + activeCls + '"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });

      var statusMeta = getStatusMeta(store.status, store.manualVerified);
      var popupHtml =
        '<div style="font-family:Plus Jakarta Sans,sans-serif;min-width:170px">' +
          '<div style="font-weight:700;font-size:13px;margin-bottom:2px">' + escapeHtml(store.name) + '</div>' +
          '<div style="font-size:11.5px;color:#475569;margin-bottom:6px">' + escapeHtml(store.categoryLabel) + ' · ' + escapeHtml(statusMeta.short) + '</div>' +
          '<div style="font-size:11.5px;font-weight:700;color:#047857">Simplicidade: ' + store.analysis.score + '/100</div>' +
        '</div>';

      var marker = window.L.marker([store.lat, store.lon], { icon: icon })
        .bindPopup(popupHtml)
        .on('click', function () {
          openDrawer(store.id);
        });

      marker.addTo(state.markersLayer);
      state.markersById[store.id] = marker;
      bounds.push([store.lat, store.lon]);
    });

    if (shouldFitBounds !== false) {
      if (bounds.length) {
        state.map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
      } else if (state.location) {
        state.map.setView([state.location.lat, state.location.lon], 14);
      }
    }
  }

  /* FILTER + RENDER */
  function computeFiltered() {
    var txt = state.filterText.trim().toLowerCase();
    var list = state.stores.filter(function (s) {
      if (state.filterStatus !== 'all' && s.status !== state.filterStatus) return false;
      if (state.filterOnlySimple && s.analysis.verdict !== 'simple') return false;
      if (state.filterOnlyPhone && !s.phone) return false;
      if (state.filterHideChains && s.analysis.checklist.isChain) return false;
      if (txt) {
        var hay = (s.name + ' ' + s.categoryLabel + ' ' + (s.address || '') + ' ' + (s.analysis.profileLabel || '')).toLowerCase();
        if (hay.indexOf(txt) === -1) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      if (state.sortBy === 'simplicity') return b.analysis.score - a.analysis.score;
      if (state.sortBy === 'distance') {
        var da = a.distanceKm === null || a.distanceKm === undefined ? 999 : a.distanceKm;
        var db = b.distanceKm === null || b.distanceKm === undefined ? 999 : b.distanceKm;
        return da - db;
      }
      if (state.sortBy === 'name') return a.name.localeCompare(b.name, 'pt-BR');
      return b.analysis.opportunityScore - a.analysis.opportunityScore;
    });

    state.filteredStores = list;
  }

  function renderKpis() {
    var total = state.stores.length;
    var noneCount = state.stores.filter(function (s) { return s.status === 'none'; }).length;
    var socialCount = state.stores.filter(function (s) { return s.status === 'social'; }).length;
    var simpleOpp = state.stores.filter(function (s) {
      return (s.status === 'none' || s.status === 'social') && s.analysis.verdict === 'simple';
    }).length;

    document.getElementById('kpi-total').textContent = total;
    document.getElementById('kpi-none').textContent = noneCount;
    document.getElementById('kpi-social').textContent = socialCount;
    document.getElementById('kpi-simple').textContent = simpleOpp;
  }

  function updateFunnelBadge() {
    var count = Object.keys(state.saved).length;
    document.getElementById('funnel-badge').textContent = count;
  }

  function renderStoreCard(store) {
    var stMeta = getStatusMeta(store.status, store.manualVerified);
    var vMeta = getVerdictMeta(store.analysis.verdict);
    var isSaved = Boolean(state.saved[store.id]);
    var isSelected = state.selectedId === store.id;
    var distStr = store.distanceKm !== null && store.distanceKm !== undefined
      ? store.distanceKm.toFixed(1).replace('.', ',') + ' km'
      : '';

    var verifiedTag = store.manualVerified
      ? '<span class="badge badge-emerald">Confirmado por você</span>'
      : '';
    var savedTag = isSaved
      ? '<span class="badge badge-slate">Salvo · ' + escapeHtml(getStageLabel(state.saved[store.id].stage)) + '</span>'
      : '';

    var googleUrl = Analyzer.buildGoogleSearchUrl(store);
    var mapsUrl = Analyzer.buildGoogleMapsUrl(store);

    return (
      '<article class="store-card' + (isSelected ? ' selected' : '') + '" data-store-id="' + escapeHtml(store.id) + '">' +
        '<div class="store-card-top">' +
          '<div class="store-main">' +
            '<div class="badge-row">' +
              '<span class="badge ' + stMeta.cls + '">' + escapeHtml(stMeta.label) + '</span>' +
              '<span class="badge ' + vMeta.cls + '">' + escapeHtml(vMeta.label) + '</span>' +
              verifiedTag + savedTag +
            '</div>' +
            '<h3 class="store-name">' + escapeHtml(store.name) + '</h3>' +
            '<div class="store-meta">' +
              '<span>' + escapeHtml(store.categoryLabel) + '</span>' +
              (store.address ? '<span>' + escapeHtml(store.address) + '</span>' : '') +
              (distStr ? '<span>' + escapeHtml(distStr) + '</span>' : '') +
              (store.phone ? '<span class="mono">' + escapeHtml(store.phone) + '</span>' : '') +
              (store.osmUrl ? '<a class="source-tag" href="' + escapeHtml(store.osmUrl) + '" target="_blank" rel="noopener" data-stop="1">Fonte: OSM</a>' : '') +
            '</div>' +
          '</div>' +
          '<div class="score-pill ' + vMeta.scoreCls + '" title="Índice estimado de simplicidade para criar um site de divulgação">' +
            '<span class="score-num">' + store.analysis.score + '</span>' +
            '<span class="score-lbl">Simples</span>' +
          '</div>' +
        '</div>' +

        '<div class="store-verdict-line">' +
          '<span><strong>Sugestão:</strong> ' + escapeHtml(store.analysis.siteType) + '</span>' +
          '<span class="store-verdict-meta">' + escapeHtml(store.analysis.estimatedDays) + ' · Est. ' + escapeHtml(store.analysis.priceRange) + '</span>' +
        '</div>' +

        '<div class="store-actions">' +
          '<div class="store-actions-left">' +
            '<button type="button" class="btn btn-primary btn-xs" data-action="open" data-id="' + escapeHtml(store.id) + '">Ver diagnóstico</button>' +
            '<button type="button" class="btn btn-dark btn-xs" data-action="preview" data-id="' + escapeHtml(store.id) + '">Gerar prévia</button>' +
            '<a class="btn btn-outline btn-xs" href="' + escapeHtml(googleUrl) + '" target="_blank" rel="noopener" data-stop="1">Confirmar no Google</a>' +
            '<a class="btn btn-ghost btn-xs" href="' + escapeHtml(mapsUrl) + '" target="_blank" rel="noopener" data-stop="1">Maps</a>' +
          '</div>' +
          '<div class="store-actions-right">' +
            '<button type="button" class="btn btn-ghost btn-xs" data-action="toggle-save" data-id="' + escapeHtml(store.id) + '">' +
              (isSaved ? 'No funil ✓' : '+ Salvar') +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderResults(fitMap) {
    renderKpis();
    computeFiltered();

    var meta = document.getElementById('results-meta');
    var listEl = document.getElementById('store-list');

    if (state.loading) {
      meta.textContent = '';
      listEl.innerHTML =
        '<div class="state-card">' +
          '<div class="spinner"></div>' +
          '<h3>Buscando comércios reais no OpenStreetMap...</h3>' +
          '<p>Consultando os servidores oficiais do OpenStreetMap. Isso pode levar alguns segundos dependendo da cidade.</p>' +
        '</div>';
      return;
    }

    if (!state.hasSearched) {
      meta.textContent = '';
      listEl.innerHTML =
        '<div class="state-card">' +
          '<h3>Faça uma busca real para começar</h3>' +
          '<p>Este site <strong>não exibe mais dados fictícios</strong>. Digite sua cidade, bairro ou CEP acima — ou clique em <strong>Usar minha localização</strong> para listar comércios reais ao seu redor.</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-empty-gps">Usar minha localização agora</button>' +
        '</div>';
      var eg = document.getElementById('btn-empty-gps');
      if (eg) eg.addEventListener('click', useCurrentLocation);
      updateMapMarkers(false);
      return;
    }

    if (!state.stores.length) {
      meta.textContent = '';
      listEl.innerHTML =
        '<div class="state-card">' +
          '<h3>Nenhuma loja encontrada nessa região/filtro</h3>' +
          '<p>Aumente o raio (ex.: 4 km ou 7 km), selecione "Todas as lojas e comércios" ou pesquise um bairro comercial próximo.</p>' +
        '</div>';
      updateMapMarkers(fitMap);
      return;
    }

    meta.innerHTML =
      '<span>Mostrando <strong>' + state.filteredStores.length + '</strong> de ' + state.stores.length + ' lojas reais</span>' +
      '<span class="badge badge-sky">' + escapeHtml(state.sourceLabel) + '</span>';

    if (!state.filteredStores.length) {
      listEl.innerHTML =
        '<div class="state-card">' +
          '<h3>Nenhuma loja para os filtros ativos</h3>' +
          '<p>Desmarque "Só com telefone", "Só site simples" ou limpe o campo de texto para ver mais resultados reais.</p>' +
        '</div>';
      updateMapMarkers(fitMap);
      return;
    }

    listEl.innerHTML = state.filteredStores.map(renderStoreCard).join('');
    updateMapMarkers(fitMap);
  }

  /* REAL SEARCH */
  async function executeSearch(evt, overrideCoords) {
    if (evt) evt.preventDefault();
    var queryInput = document.getElementById('search-query');
    var query = queryInput.value.trim();
    var categoryId = document.getElementById('search-category').value;
    var radiusKm = document.getElementById('search-radius').value;
    if (!query && !overrideCoords) {
      queryInput.focus();
      showToast('Digite uma cidade, bairro ou CEP.');
      return;
    }

    var btn = document.getElementById('btn-search');
    btn.disabled = true;
    state.loading = true;
    state.hasSearched = true;
    state.selectedId = null;
    closeDrawer();
    setBanner('', '');
    renderResults();

    try {
      var res = await Data.searchOpenStreetMap({
        query: query || (overrideCoords && overrideCoords.label) || '',
        categoryId: categoryId,
        radiusKm: radiusKm,
        coords: overrideCoords || null
      });
      state.location = res.location;
      state.sourceLabel = res.sourceLabel || 'OpenStreetMap';
      state.stores = res.stores.map(applyOverride);
      state.loading = false;
      if (query) saveJson(STORAGE_LAST_QUERY, query);

      if (state.stores.length) {
        var withoutSite = state.stores.filter(function (s) {
          return s.status === 'none' || s.status === 'social';
        }).length;
        var withPhone = state.stores.filter(function (s) { return Boolean(s.phone); }).length;
        setBanner(
          'success',
          '<span><strong>Dados reais carregados de ' + escapeHtml(res.location.city) + ':</strong> ' +
          state.stores.length + ' comércios encontrados (' + withoutSite + ' sem site próprio no OSM · ' +
          withPhone + ' com telefone cadastrado). Sempre clique em <strong>Confirmar no Google</strong> antes de abordar.</span>'
        );
      } else {
        setBanner(
          'warn',
          '<span>O OpenStreetMap não retornou comércios para essa combinação em ' + escapeHtml(res.location.city) + '. Tente aumentar o raio ou selecionar "Todas as lojas e comércios".</span>'
        );
      }
      renderResults(true);
    } catch (err) {
      state.loading = false;
      state.stores = [];
      setBanner(
        'warn',
        '<span><strong>Erro na consulta real:</strong> ' + escapeHtml(err.message || 'verifique sua conexão') + '.</span>'
      );
      renderResults(false);
    } finally {
      btn.disabled = false;
    }
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      showToast('Seu navegador não suporta geolocalização.');
      return;
    }
    var gpsBtn = document.getElementById('btn-use-gps');
    gpsBtn.disabled = true;
    showToast('Obtendo sua localização...');

    navigator.geolocation.getCurrentPosition(
      async function (pos) {
        try {
          var lat = pos.coords.latitude;
          var lon = pos.coords.longitude;
          var rev = await Data.reverseGeocode(lat, lon);
          document.getElementById('search-query').value = rev.label;
          gpsBtn.disabled = false;
          executeSearch(null, { lat: lat, lon: lon, city: rev.city, label: rev.label });
        } catch (err) {
          gpsBtn.disabled = false;
          showToast(err.message || 'Não foi possível localizar seu bairro.');
        }
      },
      function () {
        gpsBtn.disabled = false;
        showToast('Permissão de localização negada. Digite sua cidade ou CEP.');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }

  /* SHARED DIAGNOSTIC BLOCK */
  function renderDiagnosticHtml(analysis) {
    var signalsHtml = analysis.signals.map(function (sig) {
      var icon = sig.status === 'good' ? '✓' : (sig.status === 'warn' ? '!' : '×');
      return (
        '<li>' +
          '<span class="sig-icon ' + sig.status + '">' + icon + '</span>' +
          '<div><strong>' + escapeHtml(sig.label) + '</strong><br><span class="muted">' + escapeHtml(sig.detail) + '</span></div>' +
        '</li>'
      );
    }).join('');

    var sectionsHtml = analysis.sections.map(function (sec) {
      return '<li>' + escapeHtml(sec) + '</li>';
    }).join('');

    var stackHtml = analysis.stack.map(function (st) {
      return '<span class="tag">' + escapeHtml(st) + '</span>';
    }).join('');

    return (
      '<div class="verdict-box ' + analysis.verdict + '">' +
        '<div class="verdict-top">' +
          '<h3>' + escapeHtml(analysis.verdictLabel) + '</h3>' +
          '<span class="verdict-score">' + analysis.score + '/100</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill ' + analysis.verdict + '" style="width:' + analysis.score + '%"></div></div>' +
        '<p>' + escapeHtml(analysis.verdictSummary) + '</p>' +
      '</div>' +

      '<div class="spec-grid">' +
        '<div class="spec-item"><small>Formato sugerido</small><strong>' + escapeHtml(analysis.siteType) + '</strong></div>' +
        '<div class="spec-item"><small>Nicho identificado</small><strong>' + escapeHtml(analysis.profileLabel) + '</strong></div>' +
        '<div class="spec-item"><small>Prazo estimado</small><strong class="mono">' + escapeHtml(analysis.estimatedDays) + '</strong></div>' +
        '<div class="spec-item"><small>Faixa sugerida (referência)</small><strong class="mono">' + escapeHtml(analysis.priceRange) + '</strong></div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h4>Critérios avaliados</h4>' +
        '<ul class="signal-list">' + signalsHtml + '</ul>' +
      '</div>' +

      '<div class="section-block">' +
        '<h4>Estrutura recomendada do site simples</h4>' +
        '<ul class="check-list-simple">' + sectionsHtml + '</ul>' +
      '</div>' +

      '<div class="section-block">' +
        '<h4>Ferramentas recomendadas</h4>' +
        '<div class="tag-row">' + stackHtml + '</div>' +
      '</div>'
    );
  }

  /* DRAWER */
  function openDrawer(id) {
    var store = findStoreById(id);
    if (!store) return;
    state.selectedId = id;
    renderResults(false);
    if (state.map && store.lat && store.lon) {
      state.map.panTo([store.lat, store.lon], { animate: true });
    }

    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('detail-drawer');
    backdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () {
      drawer.classList.add('open');
    });
    renderDrawerContent(store);
  }

  function closeDrawer() {
    state.selectedId = null;
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('detail-drawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(function () {
      if (!drawer.classList.contains('open')) backdrop.hidden = true;
    }, 200);
    document.querySelectorAll('.store-card.selected').forEach(function (el) {
      el.classList.remove('selected');
    });
  }

  function renderDrawerContent(store) {
    var stMeta = getStatusMeta(store.status, store.manualVerified);
    var vMeta = getVerdictMeta(store.analysis.verdict);

    document.getElementById('drawer-badges').innerHTML =
      '<span class="badge ' + stMeta.cls + '">' + escapeHtml(stMeta.label) + '</span>' +
      '<span class="badge ' + vMeta.cls + '">' + escapeHtml(vMeta.label) + '</span>' +
      (store.source ? '<span class="badge badge-slate">' + escapeHtml(store.source) + '</span>' : '');

    document.getElementById('drawer-name').textContent = store.name;
    document.getElementById('drawer-subtitle').textContent =
      [store.categoryLabel, store.city].filter(Boolean).join(' · ');

    var googleUrl = Analyzer.buildGoogleSearchUrl(store);
    var mapsUrl = Analyzer.buildGoogleMapsUrl(store);
    var pitches = Analyzer.generatePitches(store, store.analysis);
    var currentPitch = pitches[state.activePitchTone] || pitches.direto;
    var waUrl = Analyzer.buildWhatsAppUrl(store.phone, currentPitch);

    var savedEntry = state.saved[store.id];
    var currentStage = savedEntry ? savedEntry.stage : 'novo';
    var currentNotes = savedEntry ? (savedEntry.notes || '') : '';

    var checklistHtml = CHECKLIST_ITEMS.map(function (item) {
      var checked = store.analysis.checklist[item.key] ? ' checked' : '';
      return (
        '<label class="check-item">' +
          '<input type="checkbox" data-drawer-check="' + item.key + '"' + checked + ' />' +
          '<span>' + escapeHtml(item.label) + '</span>' +
        '</label>'
      );
    }).join('');

    var linkButtons =
      '<button type="button" class="btn btn-primary btn-xs" id="btn-drawer-preview">Gerar site de prévia</button>' +
      '<a class="btn btn-outline btn-xs" href="' + escapeHtml(googleUrl) + '" target="_blank" rel="noopener">Confirmar no Google</a>' +
      '<a class="btn btn-outline btn-xs" href="' + escapeHtml(mapsUrl) + '" target="_blank" rel="noopener">Abrir no Maps</a>';
    if (store.websiteUrl) {
      linkButtons += '<a class="btn btn-outline btn-xs" href="' + escapeHtml(store.websiteUrl) + '" target="_blank" rel="noopener">Abrir site</a>';
    }
    if (store.socialUrl) {
      linkButtons += '<a class="btn btn-outline btn-xs" href="' + escapeHtml(store.socialUrl) + '" target="_blank" rel="noopener">Rede social</a>';
    }
    if (store.osmUrl) {
      linkButtons += '<a class="btn btn-ghost btn-xs" href="' + escapeHtml(store.osmUrl) + '" target="_blank" rel="noopener">Fonte OSM (' + escapeHtml(store.osmId || 'ver') + ')</a>';
    }

    var stageOptions = PIPELINE_STAGES.map(function (s) {
      return '<option value="' + s.id + '"' + (s.id === currentStage ? ' selected' : '') + '>' + escapeHtml(s.label) + '</option>';
    }).join('');

    var body = document.getElementById('drawer-body');
    body.innerHTML =
      '<div class="verify-bar">' +
        '<div class="verify-bar-label">1. Confirmar status real do site (após checar no Google)</div>' +
        '<div class="verify-actions">' +
          '<button type="button" class="status-toggle-btn' + (store.status === 'none' ? ' active-none' : '') + '" data-set-status="none">Sem site confirmado</button>' +
          '<button type="button" class="status-toggle-btn' + (store.status === 'social' ? ' active-social' : '') + '" data-set-status="social">Só rede social</button>' +
          '<button type="button" class="status-toggle-btn' + (store.status === 'own' ? ' active-own' : '') + '" data-set-status="own">Já tem site</button>' +
        '</div>' +
      '</div>' +

      '<div class="info-grid">' +
        '<div class="info-row"><small>Endereço</small><span>' + escapeHtml(store.address || 'Não informado no OSM') + '</span></div>' +
        '<div class="info-row"><small>Telefone / WhatsApp</small><span class="mono">' + escapeHtml(store.phone || 'Não informado no OSM') + '</span></div>' +
        '<div class="info-row"><small>Horário</small><span>' + escapeHtml(store.openingHours || 'Não informado no OSM') + '</span></div>' +
        '<div class="info-row"><small>Link cadastrado no OSM</small>' +
          (store.websiteUrl
            ? '<a href="' + escapeHtml(store.websiteUrl) + '" target="_blank" rel="noopener">' + escapeHtml(Analyzer.extractHostname(store.websiteUrl) || store.websiteUrl) + '</a>'
            : (store.socialUrl
              ? '<a href="' + escapeHtml(store.socialUrl) + '" target="_blank" rel="noopener">' + escapeHtml(Analyzer.extractHostname(store.socialUrl) || 'Abrir perfil') + '</a>'
              : '<span class="muted">Nenhum cadastrado</span>')) +
        '</div>' +
      '</div>' +

      '<div class="link-strip">' + linkButtons + '</div>' +

      renderDiagnosticHtml(store.analysis) +

      '<div class="section-block">' +
        '<h4>Ajustar diagnóstico (checklist rápido)</h4>' +
        '<div class="checklist-box">' +
          '<div class="check-grid">' + checklistHtml + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h4>Mensagem pronta para abordagem</h4>' +
        '<div class="pitch-tabs">' +
          '<button type="button" class="pitch-tab' + (state.activePitchTone === 'direto' ? ' active' : '') + '" data-tone="direto">Direto</button>' +
          '<button type="button" class="pitch-tab' + (state.activePitchTone === 'consultivo' ? ' active' : '') + '" data-tone="consultivo">Consultivo</button>' +
          '<button type="button" class="pitch-tab' + (state.activePitchTone === 'curto' ? ' active' : '') + '" data-tone="curto">Curto</button>' +
        '</div>' +
        '<textarea class="pitch-box" id="drawer-pitch-text">' + escapeHtml(currentPitch) + '</textarea>' +
        '<div class="form-actions">' +
          '<button type="button" class="btn btn-dark btn-sm" id="btn-copy-pitch">Copiar mensagem</button>' +
          (waUrl
            ? '<a class="btn btn-primary btn-sm" id="btn-open-wa" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener">Abrir no WhatsApp</a>'
            : '<span class="muted" style="font-size:12px;align-self:center">Sem telefone no OSM — veja no Google Maps ou Instagram.</span>') +
        '</div>' +
      '</div>' +

      '<div class="drawer-funnel-box">' +
        '<h4>Salvar e acompanhar no Meu Funil</h4>' +
        '<div class="drawer-funnel-row">' +
          '<select class="select-compact" id="drawer-stage">' + stageOptions + '</select>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-drawer-save">' +
            (savedEntry ? 'Atualizar no funil' : 'Salvar no funil') +
          '</button>' +
          (savedEntry ? '<button type="button" class="btn btn-ghost btn-sm" id="btn-drawer-remove">Remover</button>' : '') +
        '</div>' +
        '<div class="field">' +
          '<textarea id="drawer-notes" rows="2" placeholder="Anotações (ex.: dono pediu prévia, ligar terça às 14h)...">' + escapeHtml(currentNotes) + '</textarea>' +
        '</div>' +
      '</div>';

    body.querySelectorAll('[data-set-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var newStatus = btn.dataset.setStatus;
        state.overrides[store.id] = Object.assign({}, state.overrides[store.id], { status: newStatus });
        saveJson(STORAGE_OVERRIDES, state.overrides);
        refreshStoreEverywhere(store.id);
        renderDrawerContent(findStoreById(store.id));
        showToast('Status atualizado para: ' + getStatusMeta(newStatus, true).label);
      });
    });

    body.querySelectorAll('[data-drawer-check]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var key = cb.dataset.drawerCheck;
        var prevOv = state.overrides[store.id] || {};
        var nextChecklist = Object.assign({}, store.analysis.checklist, prevOv.checklist || {});
        nextChecklist[key] = cb.checked;
        state.overrides[store.id] = Object.assign({}, prevOv, { checklist: nextChecklist });
        saveJson(STORAGE_OVERRIDES, state.overrides);
        refreshStoreEverywhere(store.id);
        renderDrawerContent(findStoreById(store.id));
      });
    });

    body.querySelectorAll('[data-tone]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activePitchTone = btn.dataset.tone;
        renderDrawerContent(findStoreById(store.id));
      });
    });

    var pitchArea = document.getElementById('drawer-pitch-text');
    var copyBtn = document.getElementById('btn-copy-pitch');
    var waLink = document.getElementById('btn-open-wa');

    if (pitchArea && waLink) {
      pitchArea.addEventListener('input', function () {
        var updatedWa = Analyzer.buildWhatsAppUrl(store.phone, pitchArea.value);
        if (updatedWa) waLink.href = updatedWa;
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(pitchArea.value);
      });
    }

    var drawerPreviewBtn = document.getElementById('btn-drawer-preview');
    if (drawerPreviewBtn) {
      drawerPreviewBtn.addEventListener('click', function () {
        openPreview(findStoreById(store.id));
      });
    }

    var saveBtn = document.getElementById('btn-drawer-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var stage = document.getElementById('drawer-stage').value;
        var notes = document.getElementById('drawer-notes').value.trim();
        var latestStore = findStoreById(store.id);
        state.saved[store.id] = {
          id: store.id,
          store: latestStore,
          stage: stage,
          notes: notes,
          savedAt: new Date().toISOString()
        };
        saveJson(STORAGE_SAVED, state.saved);
        updateFunnelBadge();
        renderResults(false);
        renderDrawerContent(latestStore);
        showToast('Loja salva no funil!');
      });
    }

    var remBtn = document.getElementById('btn-drawer-remove');
    if (remBtn) {
      remBtn.addEventListener('click', function () {
        delete state.saved[store.id];
        saveJson(STORAGE_SAVED, state.saved);
        updateFunnelBadge();
        renderResults(false);
        renderDrawerContent(findStoreById(store.id));
        showToast('Removida do funil.');
      });
    }
  }

  function refreshStoreEverywhere(id) {
    state.stores = state.stores.map(function (s) {
      return s.id === id ? applyOverride(s) : s;
    });
    if (state.saved[id]) {
      state.saved[id].store = applyOverride(state.saved[id].store);
      saveJson(STORAGE_SAVED, state.saved);
    }
    renderResults(false);
    if (state.activeTab === 'funil') renderFunnel();
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Mensagem copiada!');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Mensagem copiada!');
    } catch (e) {
      showToast('Selecione e copie o texto manualmente.');
    }
    ta.remove();
  }

  /* MANUAL ANALYZER + CNPJ LOOKUP */
  async function handleCnpjLookup() {
    var input = document.getElementById('m-cnpj');
    var status = document.getElementById('m-cnpj-status');
    var btn = document.getElementById('btn-lookup-cnpj');
    var raw = input.value.trim();

    btn.disabled = true;
    status.textContent = 'Consultando CNPJ na Receita Federal...';

    try {
      var info = await Data.lookupCnpj(raw);
      document.getElementById('m-name').value = info.name;
      document.getElementById('m-city').value = info.city;
      document.getElementById('m-phone').value = info.phone;
      document.getElementById('m-address').value = info.address;
      if (info.cnaeDescricao) {
        var inferred = Analyzer.inferProfileKey(info.cnaeDescricao, info.name);
        document.getElementById('m-profile').value = inferred;
      }
      status.textContent = 'Encontrado: ' + info.razaoSocial + ' · Situação: ' + (info.situacao || '—') + (info.cnaeDescricao ? ' · ' + info.cnaeDescricao : '');
      renderManualPreview();
      showToast('Dados reais preenchidos pelo CNPJ!');
    } catch (err) {
      status.textContent = err.message || 'Erro ao consultar CNPJ.';
    } finally {
      btn.disabled = false;
    }
  }

  function readManualForm() {
    var name = document.getElementById('m-name').value.trim() || 'Digite o nome da loja';
    var city = document.getElementById('m-city').value.trim();
    var profileKey = document.getElementById('m-profile').value || 'geral';
    var profile = Analyzer.CATEGORY_PROFILES[profileKey] || Analyzer.CATEGORY_PROFILES.geral;
    var phone = document.getElementById('m-phone').value.trim();
    var rawUrl = document.getElementById('m-url').value.trim();
    var address = document.getElementById('m-address').value.trim();
    var openingHours = document.getElementById('m-hours').value.trim();

    var cls = Analyzer.classifyWebsite(rawUrl, {});
    var checklist = {
      whatsappFlow: document.getElementById('mc-whatsapp').checked,
      localAudience: document.getElementById('mc-local').checked,
      hasPhotosReady: document.getElementById('mc-photos').checked,
      needsEcommerce: document.getElementById('mc-ecommerce').checked,
      needsInventory: document.getElementById('mc-inventory').checked,
      needsLogin: document.getElementById('mc-login').checked,
      isChain: document.getElementById('mc-chain').checked
    };

    var store = {
      id: 'manual-' + Date.now(),
      source: 'Manual / CNPJ',
      name: name,
      rawCategory: profileKey,
      categoryLabel: profile.label,
      profileKey: profileKey,
      status: cls.status,
      statusReason: cls.reason,
      websiteUrl: cls.status === 'own' ? cls.detectedUrl : '',
      socialUrl: cls.status === 'social' ? cls.detectedUrl : '',
      phone: phone,
      openingHours: openingHours,
      address: address,
      city: city,
      lat: null,
      lon: null,
      distanceKm: null
    };
    store.analysis = Analyzer.analyzeStore(store, checklist);
    return { store: store, cls: cls, checklist: checklist };
  }

  function renderManualPreview() {
    var data = readManualForm();
    var stMeta = getStatusMeta(data.store.status, false);

    var hint = document.getElementById('m-url-hint');
    hint.textContent = data.cls.label + ' — ' + data.cls.reason;

    var preview = document.getElementById('manual-preview');
    preview.innerHTML =
      '<div class="badge-row" style="margin-bottom:10px">' +
        '<span class="badge ' + stMeta.cls + '">' + escapeHtml(data.cls.label) + '</span>' +
        '<span class="badge badge-slate">Diagnóstico ao vivo</span>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px;flex-wrap:wrap">' +
        '<div>' +
          '<h3 style="font-size:18px;font-weight:800;margin-bottom:2px">' + escapeHtml(data.store.name) + '</h3>' +
          '<p class="muted" style="font-size:12.5px">' + escapeHtml(data.cls.reason) + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn-dark btn-sm" id="btn-manual-preview-site">Gerar site de prévia</button>' +
      '</div>' +
      '<div style="height:8px"></div>' +
      renderDiagnosticHtml(data.store.analysis);

    var mpBtn = document.getElementById('btn-manual-preview-site');
    if (mpBtn) {
      mpBtn.addEventListener('click', function () {
        openPreview(readManualForm().store);
      });
    }
  }

  function submitManualForm(evt) {
    evt.preventDefault();
    var nameInput = document.getElementById('m-name');
    if (!nameInput.value.trim()) {
      nameInput.focus();
      return;
    }
    var data = readManualForm();
    var id = 'manual-' + Date.now();
    data.store.id = id;
    state.overrides[id] = { status: data.store.status, checklist: data.checklist };
    saveJson(STORAGE_OVERRIDES, state.overrides);
    state.saved[id] = {
      id: id,
      store: data.store,
      stage: data.store.status === 'none' ? 'verificado' : 'novo',
      notes: '',
      savedAt: new Date().toISOString()
    };
    saveJson(STORAGE_SAVED, state.saved);
    updateFunnelBadge();
    showToast('"' + data.store.name + '" salva no Meu Funil!');
    switchTab('funil');
  }

  function resetManualForm() {
    document.getElementById('manual-form').reset();
    document.getElementById('m-cnpj').value = '';
    document.getElementById('m-cnpj-status').textContent = 'Opcional — traz nome fantasia/razão social, telefone, endereço, cidade, situação e atividade (CNAE).';
    document.getElementById('m-profile').value = 'barbearia';
    document.getElementById('mc-whatsapp').checked = true;
    document.getElementById('mc-local').checked = true;
    renderManualPreview();
  }

  /* FUNNEL TAB */
  function renderFunnel() {
    var entries = Object.keys(state.saved).map(function (k) { return state.saved[k]; });
    entries.sort(function (a, b) {
      return (b.savedAt || '').localeCompare(a.savedAt || '');
    });

    var strip = document.getElementById('pipeline-strip');
    var stripHtml =
      '<button type="button" class="pipe-btn' + (state.funnelFilter === 'all' ? ' active' : '') + '" data-pipe="all">' +
        '<span>Todas</span><strong>' + entries.length + '</strong>' +
      '</button>';

    PIPELINE_STAGES.forEach(function (st) {
      var cnt = entries.filter(function (e) { return e.stage === st.id; }).length;
      stripHtml +=
        '<button type="button" class="pipe-btn' + (state.funnelFilter === st.id ? ' active' : '') + '" data-pipe="' + st.id + '">' +
          '<span>' + escapeHtml(st.label) + '</span><strong>' + cnt + '</strong>' +
        '</button>';
    });
    strip.innerHTML = stripHtml;

    strip.querySelectorAll('[data-pipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.funnelFilter = btn.dataset.pipe;
        renderFunnel();
      });
    });

    var filtered = entries.filter(function (e) {
      return state.funnelFilter === 'all' || e.stage === state.funnelFilter;
    });

    var listEl = document.getElementById('funnel-list');
    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="state-card">' +
          '<h3>Seu funil está vazio aqui</h3>' +
          '<p>Salve lojas reais na aba "Explorar lojas" ou adicione uma pelo CNPJ/manualmente em "Analisar loja / CNPJ".</p>' +
        '</div>';
      return;
    }

    listEl.innerHTML = filtered.map(function (entry) {
      var store = applyOverride(entry.store);
      var stMeta = getStatusMeta(store.status, store.manualVerified);
      var vMeta = getVerdictMeta(store.analysis.verdict);
      var pitches = Analyzer.generatePitches(store, store.analysis);
      var waUrl = Analyzer.buildWhatsAppUrl(store.phone, pitches.direto);

      var stageOptions = PIPELINE_STAGES.map(function (s) {
        return '<option value="' + s.id + '"' + (s.id === entry.stage ? ' selected' : '') + '>' + escapeHtml(s.label) + '</option>';
      }).join('');

      return (
        '<div class="funnel-card">' +
          '<div class="funnel-info">' +
            '<div class="badge-row">' +
              '<span class="badge ' + stMeta.cls + '">' + escapeHtml(stMeta.label) + '</span>' +
              '<span class="badge ' + vMeta.cls + '">' + escapeHtml(vMeta.label) + ' (' + store.analysis.score + ')</span>' +
            '</div>' +
            '<h3 class="store-name">' + escapeHtml(store.name) + '</h3>' +
            '<div class="store-meta">' +
              '<span>' + escapeHtml(store.categoryLabel) + '</span>' +
              (store.city ? '<span>' + escapeHtml(store.city) + '</span>' : '') +
              (store.phone ? '<span class="mono">' + escapeHtml(store.phone) + '</span>' : '') +
              '<span class="mono">' + escapeHtml(store.analysis.priceRange) + '</span>' +
            '</div>' +
            (entry.notes ? '<div class="funnel-note-preview">' + escapeHtml(entry.notes) + '</div>' : '') +
          '</div>' +

          '<div class="funnel-controls">' +
            '<select class="select-compact" data-funnel-stage="' + escapeHtml(entry.id) + '">' + stageOptions + '</select>' +
            '<button type="button" class="btn btn-dark btn-xs" data-funnel-preview="' + escapeHtml(entry.id) + '">Prévia do site</button>' +
            '<button type="button" class="btn btn-outline btn-xs" data-funnel-open="' + escapeHtml(entry.id) + '">Detalhes</button>' +
            (waUrl ? '<a class="btn btn-primary btn-xs" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') +
            '<button type="button" class="btn btn-ghost btn-xs" data-funnel-del="' + escapeHtml(entry.id) + '" title="Remover">Remover</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    listEl.querySelectorAll('[data-funnel-stage]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var id = sel.dataset.funnelStage;
        if (state.saved[id]) {
          state.saved[id].stage = sel.value;
          saveJson(STORAGE_SAVED, state.saved);
          renderFunnel();
          renderResults(false);
        }
      });
    });

    listEl.querySelectorAll('[data-funnel-preview]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openPreview(findStoreById(btn.dataset.funnelPreview));
      });
    });

    listEl.querySelectorAll('[data-funnel-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDrawer(btn.dataset.funnelOpen);
      });
    });

    listEl.querySelectorAll('[data-funnel-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        delete state.saved[btn.dataset.funnelDel];
        saveJson(STORAGE_SAVED, state.saved);
        updateFunnelBadge();
        renderFunnel();
        renderResults(false);
        showToast('Removida do funil.');
      });
    });
  }

  /* PREVIEW SITE MODAL */
  function renderPreviewSwatches() {
    var wrap = document.getElementById('pv-swatches');
    if (!wrap || !state.previewConfig) return;
    var keys = Object.keys(Preview.THEMES);
    wrap.innerHTML = keys.map(function (key) {
      var t = Preview.THEMES[key];
      var active = state.previewConfig.themeId === key ? ' active' : '';
      return '<button type="button" class="pv-swatch' + active + '" data-pv-theme="' + escapeHtml(key) + '" title="' + escapeHtml(t.label) + '" style="background:' + escapeHtml(t.primary) + '"></button>';
    }).join('');
    wrap.querySelectorAll('[data-pv-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.previewConfig.themeId = btn.dataset.pvTheme;
        renderPreviewSwatches();
        renderPreviewFrame();
      });
    });
  }

  function populatePreviewInputs() {
    var cfg = state.previewConfig;
    if (!cfg) return;
    document.getElementById('pv-modal-title').textContent = 'Prévia do site: ' + cfg.name;
    document.getElementById('pv-name').value = cfg.name;
    document.getElementById('pv-tagline').value = cfg.tagline;
    document.getElementById('pv-cta').value = cfg.ctaText;
    document.getElementById('pv-services-title').value = cfg.servicesTitle;
    document.getElementById('pv-services').value = cfg.servicesText;
    document.getElementById('pv-about').value = cfg.about;
    document.getElementById('pv-phone').value = cfg.phone;
    document.getElementById('pv-email').value = cfg.email || '';
    document.getElementById('pv-address').value = cfg.address;
    document.getElementById('pv-hours').value = cfg.openingHours;
    document.getElementById('pv-images').value = cfg.imagesText || '';
    document.getElementById('pv-show-banner').checked = cfg.showPreviewBanner !== false;
    document.getElementById('pv-features').value = cfg.featuresText || '';
    document.getElementById('pv-steps').value = cfg.stepsText || '';
    document.getElementById('pv-faq').value = cfg.faqText || '';
    renderPreviewSwatches();
  }

  function readPreviewInputsIntoConfig() {
    if (!state.previewConfig) return;
    state.previewConfig.name = document.getElementById('pv-name').value.trim() || 'Sua Loja';
    state.previewConfig.tagline = document.getElementById('pv-tagline').value.trim();
    state.previewConfig.ctaText = document.getElementById('pv-cta').value.trim() || 'Falar no WhatsApp';
    state.previewConfig.servicesTitle = document.getElementById('pv-services-title').value.trim() || 'Serviços';
    state.previewConfig.servicesText = document.getElementById('pv-services').value;
    state.previewConfig.about = document.getElementById('pv-about').value.trim();
    state.previewConfig.phone = document.getElementById('pv-phone').value.trim();
    state.previewConfig.email = document.getElementById('pv-email').value.trim();
    state.previewConfig.address = document.getElementById('pv-address').value.trim();
    state.previewConfig.openingHours = document.getElementById('pv-hours').value.trim();
    state.previewConfig.imagesText = document.getElementById('pv-images').value;
    state.previewConfig.showPreviewBanner = document.getElementById('pv-show-banner').checked;
    state.previewConfig.featuresText = document.getElementById('pv-features').value;
    state.previewConfig.stepsText = document.getElementById('pv-steps').value;
    state.previewConfig.faqText = document.getElementById('pv-faq').value;
    document.getElementById('pv-modal-title').textContent = 'Prévia do site: ' + state.previewConfig.name;
  }

  function renderPreviewFrame() {
    if (!state.previewConfig) return;
    state.previewHtml = Preview.buildPreviewHtml(state.previewConfig);
    var iframe = document.getElementById('preview-iframe');
    iframe.srcdoc = state.previewHtml;
  }

  function openPreview(store) {
    if (!store) return;
    state.previewConfig = Preview.getDefaultConfig(store);
    populatePreviewInputs();
    renderPreviewFrame();
    var modal = document.getElementById('preview-modal');
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePreview() {
    var modal = document.getElementById('preview-modal');
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function downloadPreviewHtml() {
    if (!state.previewHtml || !state.previewConfig) return;
    var filename = 'previa-' + Preview.slugify(state.previewConfig.name) + '.html';
    var blob = new Blob([state.previewHtml], { type: 'text/html;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast('Arquivo ' + filename + ' baixado!');
  }

  function openPreviewInNewTab() {
    if (!state.previewHtml) return;
    var blob = new Blob([state.previewHtml], { type: 'text/html;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener');
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }

  /* CSV EXPORT */
  function csvEscape(value) {
    var s = String(value === null || value === undefined ? '' : value).replace(/\r?\n/g, ' ');
    if (/[";,]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function downloadCsv(filename, rows) {
    var header = [
      'Nome', 'Ramo', 'Status do Site', 'Score Simplicidade', 'Veredito',
      'Formato Sugerido', 'Prazo Estimado', 'Faixa Sugerida', 'Telefone',
      'Endereco', 'Cidade', 'Site', 'Rede Social', 'Fonte OSM', 'Busca no Google', 'Etapa Funil', 'Anotacoes'
    ];
    var lines = [header.map(csvEscape).join(';')];
    rows.forEach(function (r) {
      lines.push(r.map(csvEscape).join(';'));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast('Arquivo CSV exportado!');
  }

  function storeToCsvRow(store, stageLabel, notes) {
    return [
      store.name,
      store.categoryLabel,
      getStatusMeta(store.status, store.manualVerified).label,
      store.analysis.score,
      store.analysis.verdictShort,
      store.analysis.siteType,
      store.analysis.estimatedDays,
      store.analysis.priceRange,
      store.phone || '',
      store.address || '',
      store.city || '',
      store.websiteUrl || '',
      store.socialUrl || '',
      store.osmUrl || store.source || '',
      Analyzer.buildGoogleSearchUrl(store),
      stageLabel || '',
      notes || ''
    ];
  }

  /* EVENTS */
  function bindEvents() {
    document.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.dataset.tab);
      });
    });

    document.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        switchTab(el.dataset.nav);
      });
    });

    document.getElementById('btn-add-manual').addEventListener('click', function () {
      switchTab('analisar');
      document.getElementById('m-name').focus();
    });

    document.getElementById('search-form').addEventListener('submit', executeSearch);
    document.getElementById('btn-use-gps').addEventListener('click', useCurrentLocation);

    document.querySelectorAll('.chip-link').forEach(function (chip) {
      chip.addEventListener('click', function () {
        document.getElementById('search-query').value = chip.dataset.city;
        executeSearch();
      });
    });

    document.querySelectorAll('.filter-pills .pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        document.querySelectorAll('.filter-pills .pill').forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');
        state.filterStatus = pill.dataset.filter;
        renderResults(true);
      });
    });

    document.getElementById('filter-only-simple').addEventListener('change', function (e) {
      state.filterOnlySimple = e.target.checked;
      renderResults(true);
    });

    document.getElementById('filter-only-phone').addEventListener('change', function (e) {
      state.filterOnlyPhone = e.target.checked;
      renderResults(true);
    });

    document.getElementById('filter-hide-chains').addEventListener('change', function (e) {
      state.filterHideChains = e.target.checked;
      renderResults(true);
    });

    document.getElementById('filter-text').addEventListener('input', function (e) {
      state.filterText = e.target.value;
      renderResults(false);
    });

    document.getElementById('sort-by').addEventListener('change', function (e) {
      state.sortBy = e.target.value;
      renderResults(false);
    });

    document.getElementById('store-list').addEventListener('click', function (e) {
      if (e.target.closest('[data-stop]')) return;

      var actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        var id = actionBtn.dataset.id;
        if (actionBtn.dataset.action === 'open') {
          openDrawer(id);
          return;
        }
        if (actionBtn.dataset.action === 'preview') {
          openPreview(findStoreById(id));
          return;
        }
        if (actionBtn.dataset.action === 'toggle-save') {
          if (state.saved[id]) {
            delete state.saved[id];
            showToast('Removida do funil.');
          } else {
            var st = findStoreById(id);
            if (st) {
              state.saved[id] = {
                id: id,
                store: st,
                stage: 'novo',
                notes: '',
                savedAt: new Date().toISOString()
              };
              showToast('Salva no Meu Funil!');
            }
          }
          saveJson(STORAGE_SAVED, state.saved);
          updateFunnelBadge();
          renderResults(false);
          return;
        }
      }

      var card = e.target.closest('.store-card');
      if (card) {
        openDrawer(card.dataset.storeId);
      }
    });

    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var pvModal = document.getElementById('preview-modal');
        if (pvModal && !pvModal.hidden) {
          closePreview();
        } else {
          closeDrawer();
        }
      }
    });

    // Preview modal events
    document.getElementById('btn-pv-close').addEventListener('click', closePreview);
    document.getElementById('btn-pv-download').addEventListener('click', downloadPreviewHtml);
    document.getElementById('btn-pv-open-tab').addEventListener('click', openPreviewInNewTab);
    document.getElementById('btn-pv-copy').addEventListener('click', function () {
      if (state.previewHtml) copyText(state.previewHtml);
    });
    var pvTimer = null;
    document.getElementById('preview-sidebar').addEventListener('input', function () {
      readPreviewInputsIntoConfig();
      clearTimeout(pvTimer);
      pvTimer = setTimeout(renderPreviewFrame, 220);
    });
    document.getElementById('pv-show-banner').addEventListener('change', function () {
      readPreviewInputsIntoConfig();
      renderPreviewFrame();
    });
    document.querySelectorAll('.pv-vp-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.pv-vp-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var shell = document.getElementById('preview-frame-shell');
        shell.className = 'preview-frame-shell ' + btn.dataset.viewport;
      });
    });

    // Manual analyzer + CNPJ
    document.getElementById('btn-lookup-cnpj').addEventListener('click', handleCnpjLookup);
    var manualForm = document.getElementById('manual-form');
    manualForm.addEventListener('input', renderManualPreview);
    manualForm.addEventListener('change', renderManualPreview);
    manualForm.addEventListener('submit', submitManualForm);
    document.getElementById('btn-reset-manual').addEventListener('click', resetManualForm);

    // Exports & clear
    document.getElementById('btn-export-results').addEventListener('click', function () {
      if (!state.filteredStores.length) {
        showToast('Nenhuma loja para exportar.');
        return;
      }
      var rows = state.filteredStores.map(function (st) {
        var sv = state.saved[st.id];
        return storeToCsvRow(st, sv ? getStageLabel(sv.stage) : '', sv ? sv.notes : '');
      });
      downloadCsv('vitrinescout-lojas-reais.csv', rows);
    });

    document.getElementById('btn-export-funnel').addEventListener('click', function () {
      var entries = Object.keys(state.saved).map(function (k) { return state.saved[k]; });
      if (!entries.length) {
        showToast('Seu funil está vazio.');
        return;
      }
      var rows = entries.map(function (e) {
        return storeToCsvRow(applyOverride(e.store), getStageLabel(e.stage), e.notes);
      });
      downloadCsv('vitrinescout-funil.csv', rows);
    });

    document.getElementById('btn-clear-funnel').addEventListener('click', function () {
      if (!Object.keys(state.saved).length) return;
      if (window.confirm('Remover todas as lojas salvas no Meu Funil?')) {
        state.saved = {};
        saveJson(STORAGE_SAVED, state.saved);
        updateFunnelBadge();
        renderFunnel();
        renderResults(false);
        showToast('Funil limpo.');
      }
    });
  }

  function init() {
    initSelects();
    initMap();
    bindEvents();
    updateFunnelBadge();
    renderManualPreview();
    renderResults(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
