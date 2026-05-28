var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'Open Topo Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_Byggnadermhjd_1 = new ol.format.GeoJSON();
var features_Byggnadermhjd_1 = format_Byggnadermhjd_1.readFeatures(json_Byggnadermhjd_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Byggnadermhjd_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Byggnadermhjd_1.addFeatures(features_Byggnadermhjd_1);
var lyr_Byggnadermhjd_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Byggnadermhjd_1, 
                style: style_Byggnadermhjd_1,
                popuplayertitle: 'Byggnadermhöjd',
                interactive: true,
                title: '<img src="styles/legend/Byggnadermhjd_1.png" /> Byggnadermhöjd'
            });
var group_Fastighet = new ol.layer.Group({
                                layers: [lyr_Byggnadermhjd_1,],
                                fold: 'close',
                                title: 'Fastighet'});
var group_LAZ = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'LAZ'});

lyr_OpenTopoMap_0.setVisible(true);lyr_Byggnadermhjd_1.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,group_Fastighet];
lyr_Byggnadermhjd_1.set('fieldAliases', {'fid': 'fid', 'OBJEKT_ID': 'OBJEKT_ID', 'OBJEKT_VER': 'OBJEKT_VER', 'DETALJTYP': 'DETALJTYP', 'ADAT': 'ADAT', 'INSAM_LAGE': 'INSAM_LAGE', 'XYFEL': 'XYFEL', 'NAMN1': 'NAMN1', 'NAMN2': 'NAMN2', 'NAMN3': 'NAMN3', 'HUVUDBYGGN': 'HUVUDBYGGN', 'ANDAMAL_1': 'ANDAMAL_1', 'ANDAMAL_1T': 'ANDAMAL_1T', 'ANDAMAL_2': 'ANDAMAL_2', 'ANDAMAL_3': 'ANDAMAL_3', 'ANDAMAL_4': 'ANDAMAL_4', 'ANDAMAL_5': 'ANDAMAL_5', 'ANDAMAL_6': 'ANDAMAL_6', 'ANDAMAL_7': 'ANDAMAL_7', 'ANDAMAL_8': 'ANDAMAL_8', 'ANDAMAL_9': 'ANDAMAL_9', 'ANDAMAL_10': 'ANDAMAL_10', 'HUSNR': 'HUSNR', '_heightmax': '_heightmax', });
lyr_Byggnadermhjd_1.set('fieldImages', {'fid': 'TextEdit', 'OBJEKT_ID': 'TextEdit', 'OBJEKT_VER': 'Range', 'DETALJTYP': 'TextEdit', 'ADAT': 'DateTime', 'INSAM_LAGE': 'TextEdit', 'XYFEL': 'Range', 'NAMN1': 'TextEdit', 'NAMN2': 'TextEdit', 'NAMN3': 'TextEdit', 'HUVUDBYGGN': 'TextEdit', 'ANDAMAL_1': 'Range', 'ANDAMAL_1T': 'TextEdit', 'ANDAMAL_2': 'Range', 'ANDAMAL_3': 'Range', 'ANDAMAL_4': 'Range', 'ANDAMAL_5': 'TextEdit', 'ANDAMAL_6': 'TextEdit', 'ANDAMAL_7': 'TextEdit', 'ANDAMAL_8': 'TextEdit', 'ANDAMAL_9': 'TextEdit', 'ANDAMAL_10': 'TextEdit', 'HUSNR': 'TextEdit', '_heightmax': 'TextEdit', });
lyr_Byggnadermhjd_1.set('fieldLabels', {'fid': 'no label', 'OBJEKT_ID': 'no label', 'OBJEKT_VER': 'no label', 'DETALJTYP': 'no label', 'ADAT': 'no label', 'INSAM_LAGE': 'no label', 'XYFEL': 'no label', 'NAMN1': 'no label', 'NAMN2': 'no label', 'NAMN3': 'no label', 'HUVUDBYGGN': 'no label', 'ANDAMAL_1': 'no label', 'ANDAMAL_1T': 'no label', 'ANDAMAL_2': 'no label', 'ANDAMAL_3': 'no label', 'ANDAMAL_4': 'no label', 'ANDAMAL_5': 'no label', 'ANDAMAL_6': 'no label', 'ANDAMAL_7': 'no label', 'ANDAMAL_8': 'no label', 'ANDAMAL_9': 'no label', 'ANDAMAL_10': 'no label', 'HUSNR': 'no label', '_heightmax': 'inline label - always visible', });
lyr_Byggnadermhjd_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});