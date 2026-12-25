(function (global) {
  'use strict';

  var Analyzer = global.VitrineScout.Analyzer;

  var CATEGORIES = [
    {
      id: 'all',
      label: 'Todas as lojas e comércios',
      nominatimTerms: ['loja', 'restaurante', 'padaria', 'barbearia', 'oficina', 'pet shop'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["amenity"~"restaurant|cafe|fast_food|bakery|bar|pub|ice_cream|pharmacy|dentist|clinic|doctors|veterinary|car_wash|car_repair"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["amenity"~"restaurant|cafe|fast_food|bakery|bar|pub|ice_cream|pharmacy|dentist|clinic|doctors|veterinary|car_wash|car_repair"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["leisure"~"fitness_centre|sports_centre"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["leisure"~"fitness_centre|sports_centre"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["craft"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["craft"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'beleza',
      label: 'Barbearias, Salões & Estética',
      nominatimTerms: ['barbearia', 'salão de beleza', 'estética'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"~"hairdresser|beauty|massage|tattoo|cosmetics"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"hairdresser|beauty|massage|tattoo|cosmetics"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'alimentacao',
      label: 'Restaurantes, Lanchonetes & Padarias',
      nominatimTerms: ['restaurante', 'padaria', 'lanchonete', 'pizzaria', 'cafeteria'],
      queryBody: function (lat, lon, r) {
        return [
          'node["amenity"~"restaurant|cafe|fast_food|bar|pub|ice_cream"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["amenity"~"restaurant|cafe|fast_food|bar|pub|ice_cream"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["shop"~"bakery|pastry|confectionery|coffee|butcher|deli"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"bakery|pastry|confectionery|coffee|butcher|deli"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'auto',
      label: 'Oficinas, Auto Center & Lava-jato',
      nominatimTerms: ['oficina mecânica', 'auto center', 'lava jato', 'borracharia'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"~"car_repair|tyres|car_parts|motorcycle_repair|motorcycle"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"car_repair|tyres|car_parts|motorcycle_repair|motorcycle"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["amenity"~"car_wash|car_repair"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["amenity"~"car_wash|car_repair"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'pet',
      label: 'Pet Shops & Veterinárias',
      nominatimTerms: ['pet shop', 'veterinária', 'banho e tosa'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"~"pet|pet_grooming"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"pet|pet_grooming"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["amenity"="veterinary"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["amenity"="veterinary"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'moda',
      label: 'Moda, Roupas & Calçados',
      nominatimTerms: ['loja de roupas', 'calçados', 'boutique', 'ótica'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"~"clothes|shoes|boutique|fashion|jewelry|bag|optician"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"clothes|shoes|boutique|fashion|jewelry|bag|optician"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'saude',
      label: 'Clínicas, Dentistas & Farmácias',
      nominatimTerms: ['clínica', 'dentista', 'odontologia', 'farmácia'],
      queryBody: function (lat, lon, r) {
        return [
          'node["amenity"~"clinic|dentist|doctors|pharmacy"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["amenity"~"clinic|dentist|doctors|pharmacy"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["healthcare"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["healthcare"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'fitness',
      label: 'Academias & Estúdios Fitness',
      nominatimTerms: ['academia', 'pilates', 'crossfit'],
      queryBody: function (lat, lon, r) {
        return [
          'node["leisure"~"fitness_centre|sports_centre|dance"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["leisure"~"fitness_centre|sports_centre|dance"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'servicos',
      label: 'Assistência Técnica & Serviços',
      nominatimTerms: ['assistência técnica', 'lavanderia', 'chaveiro', 'floricultura', 'gráfica'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"~"mobile_phone|computer|electronics|repair|laundry|dry_cleaning|tailor|locksmith|copyshop|florist"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"mobile_phone|computer|electronics|repair|laundry|dry_cleaning|tailor|locksmith|copyshop|florist"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'node["craft"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["craft"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    },
    {
      id: 'mercado',
      label: 'Mercados, Empórios & Casa',
      nominatimTerms: ['mercearia', 'hortifruti', 'supermercado', 'móveis'],
      queryBody: function (lat, lon, r) {
        return [
          'node["shop"~"convenience|supermarket|greengrocer|grocery|furniture|interior_decoration|hardware"]["name"](around:' + r + ',' + lat + ',' + lon + ');',
          'way["shop"~"convenience|supermarket|greengrocer|grocery|furniture|interior_decoration|hardware"]["name"](around:' + r + ',' + lat + ',' + lon + ');'
        ].join('\n');
      }
    }
  ];

  var OSM_TAG_LABELS = {
    hairdresser: 'Salão / Barbearia',
    beauty: 'Estética & Beleza',
    massage: 'Massoterapia / Spa',
    tattoo: 'Estúdio de Tatuagem',
    cosmetics: 'Cosméticos',
    bakery: 'Padaria',
    pastry: 'Confeitaria',
    confectionery: 'Doceria',
    coffee: 'Cafeteria',
    restaurant: 'Restaurante',
    cafe: 'Cafeteria',
    fast_food: 'Lanchonete',
    bar: 'Bar',
    pub: 'Pub',
    ice_cream: 'Sorveteria',
    car_repair: 'Oficina Mecânica',
    tyres: 'Borracharia / Pneus',
    car_parts: 'Autopeças',
    car_wash: 'Lava-jato',
    motorcycle_repair: 'Oficina de Motos',
    motorcycle: 'Loja de Motos',
    pet: 'Pet Shop',
    pet_grooming: 'Banho & Tosa',
    veterinary: 'Clínica Veterinária',
    clothes: 'Loja de Roupas',
    shoes: 'Loja de Calçados',
    boutique: 'Boutique',
    fashion: 'Moda',
    jewelry: 'Joalheria / Semijoias',
    bag: 'Bolsas & Acessórios',
    optician: 'Ótica',
    dentist: 'Consultório Odontológico',
    clinic: 'Clínica',
    doctors: 'Consultório Médico',
    pharmacy: 'Farmácia',
    fitness_centre: 'Academia',
    sports_centre: 'Centro Esportivo',
    dance: 'Estúdio de Dança',
    florist: 'Floricultura',
    furniture: 'Loja de Móveis',
    interior_decoration: 'Decoração',
    convenience: 'Mercearia / Conveniência',
    supermarket: 'Supermercado',
    greengrocer: 'Hortifruti',
    grocery: 'Empório / Mercearia',
    butcher: 'Açougue',
    deli: 'Empório / Delicatessen',
    electronics: 'Eletrônicos',
    mobile_phone: 'Celulares & Assistência',
    computer: 'Informática',
    repair: 'Assistência Técnica',
    laundry: 'Lavanderia',
    dry_cleaning: 'Lavanderia',
    tailor: 'Costura / Ateliê',
    locksmith: 'Chaveiro',
    copyshop: 'Gráfica / Papelaria',
    hardware: 'Materiais & Ferramentas',
    estate_agent: 'Imobiliária'
  };

  function fetchWithTimeout(url, options, timeoutMs) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;
    var opts = Object.assign({}, options || {});
    if (controller) opts.signal = controller.signal;
    return fetch(url, opts).finally(function () {
      if (timer) clearTimeout(timer);
    });
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    var R = 6371;
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLon = (lon2 - lon1) * Math.PI / 180;
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatOsmAddress(tags, fallbackCity) {
    var street = tags['addr:street'] || '';
    var num = tags['addr:housenumber'] || '';
    var suburb = tags['addr:suburb'] || tags['addr:neighbourhood'] || '';
    var city = tags['addr:city'] || fallbackCity || '';
    var line1 = [street, num].filter(Boolean).join(', ');
    var parts = [line1, suburb].filter(Boolean);
    if (!parts.length && city) return city;
    return parts.join(' — ');
  }

  function pickRawCategory(tags) {
    return (
      tags.shop ||
      tags.amenity ||
      tags.leisure ||
      tags.craft ||
      tags.healthcare ||
      tags.office ||
      'comercio'
    );
  }

  function normalizeOsmElement(el, center, fallbackCity, sourceName) {
    var tags = el.tags || {};
    var name = (tags.name || tags.brand || '').trim();
    if (!name) return null;

    var lat = el.lat !== undefined ? el.lat : (el.center ? el.center.lat : null);
    var lon = el.lon !== undefined ? el.lon : (el.center ? el.center.lon : null);
    if (lat === null || lon === null || isNaN(lat) || isNaN(lon)) return null;

    var rawCategory = pickRawCategory(tags);
    var categoryLabel = OSM_TAG_LABELS[rawCategory] || (rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1).replace(/_/g, ' '));
    var profileKey = Analyzer.inferProfileKey(categoryLabel + ' ' + rawCategory, name);
    var websiteInfo = Analyzer.classifyWebsite(tags.website || tags['contact:website'] || tags.url, tags);

    var rawInstagram = String(tags['contact:instagram'] || tags.instagram || '').trim();
    var instagram = Analyzer.normalizeUrl(rawInstagram);
    if (!instagram && rawInstagram && rawInstagram.indexOf(' ') === -1) {
      instagram = 'https://instagram.com/' + rawInstagram.replace(/^@/, '');
    }
    var facebook = Analyzer.normalizeUrl(tags['contact:facebook'] || tags.facebook || '');

    var socialUrl = '';
    if (websiteInfo.status === 'social') {
      socialUrl = websiteInfo.detectedUrl;
    } else if (instagram) {
      socialUrl = instagram;
    } else if (facebook) {
      socialUrl = facebook;
    }

    var phone = tags['contact:whatsapp'] || tags.phone || tags['contact:phone'] || tags.mobile || tags['contact:mobile'] || '';
    var city = tags['addr:city'] || tags['addr:town'] || tags['addr:municipality'] || fallbackCity || '';
    var address = formatOsmAddress(tags, city);
    var distanceKm = center ? haversineKm(center.lat, center.lon, lat, lon) : null;

    var store = {
      id: 'osm-' + el.type + '-' + el.id,
      osmId: el.type + '/' + el.id,
      source: sourceName || 'OpenStreetMap',
      name: name,
      rawCategory: rawCategory,
      categoryLabel: categoryLabel,
      profileKey: profileKey,
      status: websiteInfo.status,
      statusReason: websiteInfo.reason,
      websiteUrl: websiteInfo.status === 'own' ? websiteInfo.detectedUrl : '',
      socialUrl: socialUrl,
      instagramHandle: rawInstagram,
      phone: phone,
      email: tags.email || tags['contact:email'] || '',
      openingHours: tags.opening_hours || '',
      address: address,
      city: city,
      lat: Number(lat),
      lon: Number(lon),
      distanceKm: distanceKm,
      osmUrl: 'https://www.openstreetmap.org/' + el.type + '/' + el.id
    };

    store.analysis = Analyzer.analyzeStore(store);
    return store;
  }

  function normalizeNominatimItem(item, center, fallbackCity) {
    var name = (item.name || (item.display_name || '').split(',')[0] || '').trim();
    if (!name) return null;
    var lat = parseFloat(item.lat);
    var lon = parseFloat(item.lon);
    if (isNaN(lat) || isNaN(lon)) return null;

    var addr = item.address || {};
    var extra = item.extratags || {};
    var tags = Object.assign({}, extra, {
      name: name,
      'addr:street': addr.road || '',
      'addr:housenumber': addr.house_number || '',
      'addr:suburb': addr.suburb || addr.neighbourhood || addr.quarter || '',
      'addr:city': addr.city || addr.town || addr.village || addr.municipality || fallbackCity || ''
    });

    if (item.category === 'shop') tags.shop = item.type;
    else if (item.category === 'amenity') tags.amenity = item.type;
    else if (item.category === 'leisure') tags.leisure = item.type;
    else if (item.category === 'craft') tags.craft = item.type;
    else if (item.category === 'healthcare') tags.healthcare = item.type;
    else if (item.category === 'office') tags.office = item.type;

    var el = {
      type: item.osm_type || 'node',
      id: item.osm_id || item.place_id,
      lat: lat,
      lon: lon,
      tags: tags
    };
    return normalizeOsmElement(el, center, fallbackCity, 'OpenStreetMap (Nominatim)');
  }

  async function resolveBrazilianCep(query) {
    var digits = String(query || '').replace(/\D/g, '');
    if (digits.length !== 8 || !/^\d{5}-?\d{3}$/.test(String(query || '').trim())) {
      return null;
    }
    try {
      var res = await fetchWithTimeout('https://viacep.com.br/ws/' + digits + '/json/', {
        headers: { Accept: 'application/json' }
      }, 8000);
      if (!res.ok) return null;
      var data = await res.json();
      if (data.erro) return null;
      return {
        cep: data.cep,
        query: [data.logradouro, data.bairro, data.localidade, data.uf, 'Brasil'].filter(Boolean).join(', '),
        city: data.localidade || ''
      };
    } catch (e) {
      return null;
    }
  }

  async function geocodeLocation(rawQuery) {
    var cepInfo = await resolveBrazilianCep(rawQuery);
    var query = cepInfo ? cepInfo.query : rawQuery;

    var base = 'https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&accept-language=pt-BR';
    var res = await fetchWithTimeout(base + '&countrycodes=br&q=' + encodeURIComponent(query), {
      headers: { Accept: 'application/json' }
    }, 12000);

    if (!res.ok) {
      throw new Error('Serviço de localização indisponível (HTTP ' + res.status + '). Tente novamente em alguns segundos.');
    }

    var data = await res.json();
    if (!data.length && !cepInfo) {
      var res2 = await fetchWithTimeout(base + '&q=' + encodeURIComponent(query), {
        headers: { Accept: 'application/json' }
      }, 12000);
      if (res2.ok) data = await res2.json();
    }

    if (!data.length && cepInfo) {
      var cityOnly = [cepInfo.city, 'Brasil'].filter(Boolean).join(', ');
      var res3 = await fetchWithTimeout(base + '&countrycodes=br&q=' + encodeURIComponent(cityOnly), {
        headers: { Accept: 'application/json' }
      }, 12000);
      if (res3.ok) data = await res3.json();
    }

    if (!data.length) {
      throw new Error('Local não encontrado. Informe bairro, cidade e estado (ex.: "Centro, Campinas, SP") ou um CEP válido.');
    }

    var item = data[0];
    var addr = item.address || {};
    var cityName = addr.city || addr.town || addr.village || addr.municipality || item.name || (cepInfo && cepInfo.city) || rawQuery;
    var neighborhood = addr.suburb || addr.neighbourhood || addr.quarter || '';

    return {
      lat: parseFloat(item.lat),
      lon: parseFloat(item.lon),
      displayName: item.display_name,
      city: cityName,
      neighborhood: neighborhood,
      state: addr.state || ''
    };
  }

  async function reverseGeocode(lat, lon) {
    var url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&accept-language=pt-BR&lat=' +
      encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon);
    var res = await fetchWithTimeout(url, { headers: { Accept: 'application/json' } }, 10000);
    if (!res.ok) throw new Error('Não foi possível converter sua localização em endereço.');
    var data = await res.json();
    var addr = data.address || {};
    var bairro = addr.suburb || addr.neighbourhood || addr.quarter || '';
    var cidade = addr.city || addr.town || addr.village || addr.municipality || '';
    var uf = addr['ISO3166-2-lvl4'] ? String(addr['ISO3166-2-lvl4']).replace(/^BR-/, '') : (addr.state || '');
    return {
      lat: lat,
      lon: lon,
      city: cidade,
      neighborhood: bairro,
      label: [bairro, cidade, uf].filter(Boolean).join(', ') || data.display_name
    };
  }

  async function runOverpassQuery(ql) {
    var endpoints = [
      'https://overpass-api.de/api/interpreter',
      'https://overpass.kumi.systems/api/interpreter',
      'https://maps.mail.ru/osm/tools/overpass/api/interpreter'
    ];
    var lastError = null;

    for (var i = 0; i < endpoints.length; i++) {
      try {
        var res = await fetchWithTimeout(endpoints[i], {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
          body: 'data=' + encodeURIComponent(ql)
        }, 18000);

        if (!res.ok) {
          lastError = new Error('Servidor Overpass respondeu HTTP ' + res.status);
          continue;
        }
        var json = await res.json();
        if (json && Array.isArray(json.elements)) {
          return { payload: json, endpoint: endpoints[i] };
        }
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error('Servidores Overpass temporariamente indisponíveis.');
  }

  async function runNominatimPoiFallback(location, category, radiusKm) {
    var latDelta = radiusKm / 111;
    var lonDelta = radiusKm / (111 * Math.max(0.2, Math.cos(location.lat * Math.PI / 180)));
    var viewbox = [
      (location.lon - lonDelta).toFixed(5),
      (location.lat + latDelta).toFixed(5),
      (location.lon + lonDelta).toFixed(5),
      (location.lat - latDelta).toFixed(5)
    ].join(',');

    var terms = (category.nominatimTerms || ['loja', 'restaurante']).slice(0, 4);
    var seen = {};
    var stores = [];

    for (var i = 0; i < terms.length; i++) {
      var term = terms[i];
      var url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&extratags=1&limit=40&bounded=1&accept-language=pt-BR&viewbox=' +
        encodeURIComponent(viewbox) + '&q=' + encodeURIComponent(term);
      try {
        var res = await fetchWithTimeout(url, { headers: { Accept: 'application/json' } }, 10000);
        if (!res.ok) continue;
        var items = await res.json();
        for (var j = 0; j < items.length; j++) {
          var st = normalizeNominatimItem(items[j], location, location.city);
          if (!st) continue;
          var key = st.name.toLowerCase() + '|' + (st.address || '').toLowerCase();
          if (seen[key]) continue;
          seen[key] = true;
          stores.push(st);
        }
      } catch (e) {
        // continue to next term
      }
    }

    return stores;
  }

  async function searchOpenStreetMap(opts) {
    var query = (opts.query || '').trim();
    var categoryId = opts.categoryId || 'all';
    var radiusKm = Number(opts.radiusKm) || 2;
    if (!query) throw new Error('Digite uma cidade, bairro ou CEP para pesquisar.');

    var location = (opts.coords && !isNaN(opts.coords.lat) && !isNaN(opts.coords.lon))
      ? Object.assign({}, opts.coords, { city: opts.coords.city || query })
      : await geocodeLocation(query);

    var cat = CATEGORIES.find(function (c) { return c.id === categoryId; }) || CATEGORIES[0];
    var radiusMeters = Math.round(radiusKm * 1000);
    var ql = '[out:json][timeout:20];\n(\n' + cat.queryBody(location.lat, location.lon, radiusMeters) + '\n);\nout center 200;';

    var stores = [];
    var sourceLabel = 'OpenStreetMap (Overpass)';

    try {
      var overpassRes = await runOverpassQuery(ql);
      var elements = overpassRes.payload.elements || [];
      var seen = {};
      for (var i = 0; i < elements.length; i++) {
        var st = normalizeOsmElement(elements[i], location, location.city, 'OpenStreetMap');
        if (!st) continue;
        var dedupKey = st.name.toLowerCase() + '|' + (st.address || '').toLowerCase();
        if (seen[dedupKey]) continue;
        seen[dedupKey] = true;
        stores.push(st);
      }
    } catch (overpassErr) {
      // Real fallback via Nominatim POI search (still 100% real OpenStreetMap data)
      stores = await runNominatimPoiFallback(location, cat, radiusKm);
      sourceLabel = 'OpenStreetMap (Nominatim — servidor principal ocupado)';
      if (!stores.length) {
        throw new Error('Não foi possível acessar os servidores do OpenStreetMap agora (' + (overpassErr.message || 'tempo esgotado') + '). Tente novamente em alguns segundos ou reduza o raio.');
      }
    }

    return {
      location: location,
      stores: stores,
      sourceLabel: sourceLabel
    };
  }

  async function lookupCnpj(cnpjRaw) {
    var digits = String(cnpjRaw || '').replace(/\D/g, '');
    if (digits.length !== 14) {
      throw new Error('Digite um CNPJ válido com 14 números.');
    }
    var res = await fetchWithTimeout('https://brasilapi.com.br/api/cnpj/v1/' + digits, {
      headers: { Accept: 'application/json' }
    }, 10000);
    if (!res.ok) {
      if (res.status === 404) throw new Error('CNPJ não encontrado na base da Receita Federal.');
      throw new Error('Não foi possível consultar o CNPJ agora (HTTP ' + res.status + ').');
    }
    var d = await res.json();
    var phone = d.ddd_telefone_1 || d.ddd_telefone_2 || '';
    var addressParts = [
      [d.descricao_tipo_de_logradouro, d.logradouro].filter(Boolean).join(' '),
      d.numero,
      d.bairro
    ].filter(Boolean);
    return {
      cnpj: digits,
      name: (d.nome_fantasia || d.razao_social || '').trim(),
      razaoSocial: d.razao_social || '',
      cnaeDescricao: d.cnae_fiscal_descricao || '',
      situacao: d.descricao_situacao_cadastral || '',
      phone: phone,
      address: addressParts.join(', '),
      city: [d.municipio, d.uf].filter(Boolean).join(' - '),
      cep: d.cep || ''
    };
  }

  global.VitrineScout = global.VitrineScout || {};
  global.VitrineScout.Data = {
    CATEGORIES: CATEGORIES,
    searchOpenStreetMap: searchOpenStreetMap,
    reverseGeocode: reverseGeocode,
    lookupCnpj: lookupCnpj
  };
})(window);
