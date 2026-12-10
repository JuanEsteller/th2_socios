ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:25830").setExtent([448366.967494, 4063923.193352, 449831.705589, 4065695.411000]);
var wms_layers = [];


        var lyr_pnoamaxactualidad_0 = new ol.layer.Tile({
            'title': 'pnoa max actualidad',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tms-pnoa-ma.idee.es/1.0.0/pnoa-ma/{z}/{x}/{-y}.jpeg'
            })
        });
var format_TH2_1 = new ol.format.GeoJSON();
var features_TH2_1 = format_TH2_1.readFeatures(json_TH2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_TH2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TH2_1.addFeatures(features_TH2_1);
var lyr_TH2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TH2_1, 
                style: style_TH2_1,
                popuplayertitle: 'TH2',
                interactive: true,
                title: '<img src="styles/legend/TH2_1.png" /> TH2'
            });
var format_parcelas_2 = new ol.format.GeoJSON();
var features_parcelas_2 = format_parcelas_2.readFeatures(json_parcelas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_parcelas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parcelas_2.addFeatures(features_parcelas_2);
var lyr_parcelas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parcelas_2, 
                style: style_parcelas_2,
                popuplayertitle: 'parcelas',
                interactive: true,
                title: '<img src="styles/legend/parcelas_2.png" /> parcelas'
            });
var lyr_Catastro_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ovc.catastro.meh.es/Cartografia/WMS/ServidorWMS.aspx",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Catastro",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Catastro',
                            popuplayertitle: 'Catastro',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Catastro_3, 0]);

lyr_pnoamaxactualidad_0.setVisible(true);lyr_TH2_1.setVisible(true);lyr_parcelas_2.setVisible(true);lyr_Catastro_3.setVisible(false);
var layersList = [lyr_pnoamaxactualidad_0,lyr_TH2_1,lyr_parcelas_2,lyr_Catastro_3];
lyr_TH2_1.set('fieldAliases', {'fid': 'fid', });
lyr_parcelas_2.set('fieldAliases', {'fid': 'ID', 'finca': 'Finca', 'ref_catastral': 'Referencia catastral', 'sup_m2': 'Superficie (m²)', 'pct_sector': '% del sector', 'n_titulares': 'Nº de titulares', 'proindiviso': 'Proindiviso', 'cesion': 'Cesión', 'servicios': 'Servicios afectados', 'gml': 'Descargar GML', 'fotos': 'Fotos', });
lyr_TH2_1.set('fieldImages', {'fid': '', });
lyr_parcelas_2.set('fieldImages', {'fid': '', 'finca': '', 'ref_catastral': '', 'sup_m2': '', 'pct_sector': '', 'n_titulares': '', 'proindiviso': '', 'cesion': '', 'servicios': '', 'gml': '', 'fotos': '', });
lyr_TH2_1.set('fieldLabels', {'fid': 'no label', });
lyr_parcelas_2.set('fieldLabels', {'fid': 'inline label - always visible', 'finca': 'inline label - always visible', 'ref_catastral': 'inline label - always visible', 'sup_m2': 'inline label - always visible', 'pct_sector': 'inline label - always visible', 'n_titulares': 'inline label - always visible', 'proindiviso': 'inline label - always visible', 'cesion': 'inline label - always visible', 'servicios': 'inline label - always visible', 'gml': 'inline label - always visible', 'fotos': 'inline label - always visible', });
lyr_parcelas_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});