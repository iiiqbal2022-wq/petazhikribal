var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupan_lahanfix_1 = new ol.format.GeoJSON();
var features_tutupan_lahanfix_1 = format_tutupan_lahanfix_1.readFeatures(json_tutupan_lahanfix_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupan_lahanfix_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupan_lahanfix_1.addFeatures(features_tutupan_lahanfix_1);
var lyr_tutupan_lahanfix_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupan_lahanfix_1, 
                style: style_tutupan_lahanfix_1,
                popuplayertitle: 'tutupan_lahan.fix',
                interactive: true,
    title: 'tutupan_lahan.fix<br />\
    <img src="styles/legend/tutupan_lahanfix_1_0.png" /> <br />\
    <img src="styles/legend/tutupan_lahanfix_1_1.png" /> hutan<br />\
    <img src="styles/legend/tutupan_lahanfix_1_2.png" /> kebun<br />\
    <img src="styles/legend/tutupan_lahanfix_1_3.png" /> pemukiman<br />\
    <img src="styles/legend/tutupan_lahanfix_1_4.png" /> sawah<br />\
    <img src="styles/legend/tutupan_lahanfix_1_5.png" /> TNHKosong<br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_tutupan_lahanfix_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_tutupan_lahanfix_1];
lyr_tutupan_lahanfix_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'TTP_Lahan': 'TTP_Lahan', 'Nilai_CP': 'Nilai_CP', });
lyr_tutupan_lahanfix_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'TTP_Lahan': 'TextEdit', 'Nilai_CP': 'TextEdit', });
lyr_tutupan_lahanfix_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'TTP_Lahan': 'inline label - always visible', 'Nilai_CP': 'no label', });
lyr_tutupan_lahanfix_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});