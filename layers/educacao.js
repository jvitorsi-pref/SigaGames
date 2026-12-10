function carregarEscolas(){
    var layer_escolas_municipais_estaduais = new ol.layer.Vector({
		title: 'Escolas Municipais e Estaduais',
		visible: true,
		name: 'escolas_municipais_estaduais',
		style: function(feature) {            

            return new ol.style.Style({
                // Configuração da imagem no ponto do mapa
                image: new ol.style.Icon({
                    src: urlImagem,
                    crossOrigin: 'anonymous', // Evita problemas de CORS com o GeoServer
                    scale: 0.6,               // Controla o tamanho da imagem no mapa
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
				'version='+versionGeoserver+'&request=GetFeature&typename=siga:SIGA_EDU_ESTADUAL&' +
				'outputFormat=application/json&srsname=EPSG:4326&' +
				'all=' + extent.join(',') + ',EPSG:4326';
			},
			strategy: ol.loadingstrategy.all
		})
	});

    return layer_escolas_municipais_estaduais;
}