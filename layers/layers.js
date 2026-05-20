var wms_layers = [];


        var lyr_Satellitehybrid_0 = new ol.layer.Tile({
            'title': 'Satellite hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrain_1 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=p&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_Flood30112021_2 = new ol.format.GeoJSON();
var features_Flood30112021_2 = format_Flood30112021_2.readFeatures(json_Flood30112021_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood30112021_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood30112021_2.addFeatures(features_Flood30112021_2);
var lyr_Flood30112021_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood30112021_2, 
                style: style_Flood30112021_2,
                popuplayertitle: 'Flood30112021',
                interactive: true,
                title: '<img src="styles/legend/Flood30112021_2.png" /> Flood30112021'
            });
var format_Reservoirs_3 = new ol.format.GeoJSON();
var features_Reservoirs_3 = format_Reservoirs_3.readFeatures(json_Reservoirs_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Reservoirs_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Reservoirs_3.addFeatures(features_Reservoirs_3);
var lyr_Reservoirs_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Reservoirs_3, 
                style: style_Reservoirs_3,
                popuplayertitle: 'Reservoirs',
                interactive: true,
                title: '<img src="styles/legend/Reservoirs_3.png" /> Reservoirs'
            });
var format_Songchinh_4 = new ol.format.GeoJSON();
var features_Songchinh_4 = format_Songchinh_4.readFeatures(json_Songchinh_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Songchinh_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Songchinh_4.addFeatures(features_Songchinh_4);
var lyr_Songchinh_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Songchinh_4, 
                style: style_Songchinh_4,
                popuplayertitle: 'Songchinh',
                interactive: true,
                title: '<img src="styles/legend/Songchinh_4.png" /> Songchinh'
            });
var format_Songnho_5 = new ol.format.GeoJSON();
var features_Songnho_5 = format_Songnho_5.readFeatures(json_Songnho_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Songnho_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Songnho_5.addFeatures(features_Songnho_5);
var lyr_Songnho_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Songnho_5, 
                style: style_Songnho_5,
                popuplayertitle: 'Songnho',
                interactive: true,
                title: '<img src="styles/legend/Songnho_5.png" /> Songnho'
            });
var format_Dam_6 = new ol.format.GeoJSON();
var features_Dam_6 = format_Dam_6.readFeatures(json_Dam_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dam_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dam_6.addFeatures(features_Dam_6);
var lyr_Dam_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dam_6, 
                style: style_Dam_6,
                popuplayertitle: 'Dam',
                interactive: true,
                title: '<img src="styles/legend/Dam_6.png" /> Dam'
            });

lyr_Satellitehybrid_0.setVisible(true);lyr_GoogleTerrain_1.setVisible(true);lyr_Flood30112021_2.setVisible(true);lyr_Reservoirs_3.setVisible(true);lyr_Songchinh_4.setVisible(true);lyr_Songnho_5.setVisible(true);lyr_Dam_6.setVisible(true);
var layersList = [lyr_Satellitehybrid_0,lyr_GoogleTerrain_1,lyr_Flood30112021_2,lyr_Reservoirs_3,lyr_Songchinh_4,lyr_Songnho_5,lyr_Dam_6];
lyr_Flood30112021_2.set('fieldAliases', {'label': 'label', });
lyr_Reservoirs_3.set('fieldAliases', {'area': 'area', 'count': 'count', 'label': 'label', });
lyr_Songchinh_4.set('fieldAliases', {'Ten': 'Ten', });
lyr_Songnho_5.set('fieldAliases', {'Ten': 'Ten', });
lyr_Dam_6.set('fieldAliases', {'Name': 'Name', });
lyr_Flood30112021_2.set('fieldImages', {'label': 'TextEdit', });
lyr_Reservoirs_3.set('fieldImages', {'area': 'TextEdit', 'count': 'TextEdit', 'label': 'Range', });
lyr_Songchinh_4.set('fieldImages', {'Ten': 'TextEdit', });
lyr_Songnho_5.set('fieldImages', {'Ten': 'TextEdit', });
lyr_Dam_6.set('fieldImages', {'Name': 'TextEdit', });
lyr_Flood30112021_2.set('fieldLabels', {'label': 'no label', });
lyr_Reservoirs_3.set('fieldLabels', {'area': 'no label', 'count': 'no label', 'label': 'no label', });
lyr_Songchinh_4.set('fieldLabels', {'Ten': 'no label', });
lyr_Songnho_5.set('fieldLabels', {'Ten': 'no label', });
lyr_Dam_6.set('fieldLabels', {'Name': 'no label', });
lyr_Dam_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});