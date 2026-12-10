function carregarParques(urlAvatar = 'imgs/avatars/verdinho.png'){
    var layer_parques_municipais = new ol.layer.Vector({
		title: 'Parques Municipais',
		visible: true,
		name: 'parques_municipais',
		style: function(feature) {            

            return new ol.style.Style({
                // Configuração da imagem no ponto do mapa
                image: new ol.style.Icon({
                    src: urlAvatar, // Usa a imagem do personagem "parque_municipal"
                    crossOrigin: 'anonymous', // Evita problemas de CORS com o GeoServer
                    scale: 0.13,               // Controla o tamanho da imagem no mapa
                    anchor: [0.5, 0.5],       // Centraliza a imagem exatamente no ponto coordenado
                }),
                // Mantém o preenchimento e contorno caso a feição retorne um Polígono em vez de Ponto
                fill: new ol.style.Fill({
                    color: 'rgba(51,160,44,0.3)', // Reduzido opacidade caso o parque seja uma área (Polígono)
                }),
                stroke: new ol.style.Stroke({
                    color: '#00B894',
                    width: 2
                })
            });
        },
		source:  new ol.source.Vector({
			format: new ol.format.GeoJSON(),
			url: function(extent) {
			return urlGeoserver + 'wfs?service=WFS&' +
				'version='+versionGeoserver+'&request=GetFeature&typename=siga:SIGA_AMB_PARQUES_MUNICIPAIS&' +
				'outputFormat=application/json&srsname=EPSG:4326&' +
				'all=' + extent.join(',') + ',EPSG:4326';
			},
			strategy: ol.loadingstrategy.all
		})
	});

    return layer_parques_municipais;
}