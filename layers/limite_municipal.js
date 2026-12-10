var layer_limite_municipal = null;

function setLayerLimiteMunicipal(){	       	
		layer_limite_municipal = new ol.layer.Vector({
			name: 'limite_limite_municipal_busca', 
			visible: true,
            zIndex: 100,
			displayInLayerSwitcher: false,
			style: new ol.style.Style({
                fill: new ol.style.Fill({
                    color: 'rgba(186, 255, 201, 0.22)'
                }),
                stroke: new ol.style.Stroke({
                    color: '#00B894',
                    width: 5,
                    lineDash: [1, 12],
                    lineCap: 'round'
                })
            }),
			source:  new ol.source.Vector({
				format: new ol.format.GeoJSON(),
				url: function(extent) {
				return 'https://sigamapa.santoandre.sp.gov.br/geoserver/siga/wfs?' +
                    'service=WFS&' +
                    'version=1.1.0&' +
                    'request=GetFeature&' +
                    'typename=siga:SIGA_LIM_MUNICIPAL_2026&' +
                    'outputFormat=application/json&' +
                    'srsname=EPSG:4326';
				},
				strategy: ol.loadingstrategy.all
			})
		});
									
		return layer_limite_municipal;		
}