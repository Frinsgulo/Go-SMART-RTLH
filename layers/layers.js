var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_a00000019TRANSPORTASI_LN_1 = new ol.format.GeoJSON();
var features_a00000019TRANSPORTASI_LN_1 = format_a00000019TRANSPORTASI_LN_1.readFeatures(json_a00000019TRANSPORTASI_LN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_a00000019TRANSPORTASI_LN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_a00000019TRANSPORTASI_LN_1.addFeatures(features_a00000019TRANSPORTASI_LN_1);
var lyr_a00000019TRANSPORTASI_LN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_a00000019TRANSPORTASI_LN_1, 
                style: style_a00000019TRANSPORTASI_LN_1,
                popuplayertitle: 'a00000019 TRANSPORTASI_LN',
                interactive: true,
                title: '<img src="styles/legend/a00000019TRANSPORTASI_LN_1.png" /> a00000019 TRANSPORTASI_LN'
            });
var format_a00000032BATAS_ADM_AR_2 = new ol.format.GeoJSON();
var features_a00000032BATAS_ADM_AR_2 = format_a00000032BATAS_ADM_AR_2.readFeatures(json_a00000032BATAS_ADM_AR_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_a00000032BATAS_ADM_AR_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_a00000032BATAS_ADM_AR_2.addFeatures(features_a00000032BATAS_ADM_AR_2);
var lyr_a00000032BATAS_ADM_AR_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_a00000032BATAS_ADM_AR_2, 
                style: style_a00000032BATAS_ADM_AR_2,
                popuplayertitle: 'a00000032 BATAS_ADM_AR',
                interactive: true,
    title: 'a00000032 BATAS_ADM_AR<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_0.png" /> Kecamatan Lahomi<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_1.png" /> Kecamatan Lolofitu Moi<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_2.png" /> Kecamatan Mandrehe<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_3.png" /> Kecamatan Mandrehe Barat<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_4.png" /> Kecamatan Mandrehe Utara<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_5.png" /> Kecamatan Moro\'O<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_6.png" /> Kecamatan Sirombu<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_7.png" /> Kecamatan Ulu Moro\'O<br />\
    <img src="styles/legend/a00000032BATAS_ADM_AR_2_8.png" /> <br />' });
var format_a00000031BATAS_ADM_LN_3 = new ol.format.GeoJSON();
var features_a00000031BATAS_ADM_LN_3 = format_a00000031BATAS_ADM_LN_3.readFeatures(json_a00000031BATAS_ADM_LN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_a00000031BATAS_ADM_LN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_a00000031BATAS_ADM_LN_3.addFeatures(features_a00000031BATAS_ADM_LN_3);
var lyr_a00000031BATAS_ADM_LN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_a00000031BATAS_ADM_LN_3, 
                style: style_a00000031BATAS_ADM_LN_3,
                popuplayertitle: 'a00000031 BATAS_ADM_LN',
                interactive: false,
                title: '<img src="styles/legend/a00000031BATAS_ADM_LN_3.png" /> a00000031 BATAS_ADM_LN'
            });
var format_Data_RTLH_Nias_Barat_4 = new ol.format.GeoJSON();
var features_Data_RTLH_Nias_Barat_4 = format_Data_RTLH_Nias_Barat_4.readFeatures(json_Data_RTLH_Nias_Barat_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Data_RTLH_Nias_Barat_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Data_RTLH_Nias_Barat_4.addFeatures(features_Data_RTLH_Nias_Barat_4);
var lyr_Data_RTLH_Nias_Barat_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Data_RTLH_Nias_Barat_4, 
                style: style_Data_RTLH_Nias_Barat_4,
                popuplayertitle: 'Data_RTLH_Nias_Barat',
                interactive: true,
                title: '<img src="styles/legend/Data_RTLH_Nias_Barat_4.png" /> Data_RTLH_Nias_Barat'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_a00000019TRANSPORTASI_LN_1.setVisible(true);lyr_a00000032BATAS_ADM_AR_2.setVisible(true);lyr_a00000031BATAS_ADM_LN_3.setVisible(true);lyr_Data_RTLH_Nias_Barat_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_a00000019TRANSPORTASI_LN_1,lyr_a00000032BATAS_ADM_AR_2,lyr_a00000031BATAS_ADM_LN_3,lyr_Data_RTLH_Nias_Barat_4];
lyr_a00000019TRANSPORTASI_LN_1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'JENIS': 'JENIS', 'FUNGSI': 'FUNGSI', 'NAMOBJ': 'NAMOBJ', 'SUMBER': 'SUMBER', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Length': 'Shape_Length', });
lyr_a00000032BATAS_ADM_AR_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'PROVINSI': 'PROVINSI', 'KABUPATEN': 'KABUPATEN', 'KECAMATAN': 'KECAMATAN', 'SUMBER': 'SUMBER', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_a00000031BATAS_ADM_LN_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'JENIS': 'JENIS', 'STATUS': 'STATUS', 'SUMBER': 'SUMBER', 'Shape_Length': 'Shape_Length', });
lyr_Data_RTLH_Nias_Barat_4.set('fieldAliases', {'Nama_Lengk': 'Nama_Lengk', 'Nomor_KTP': 'Nomor_KTP', 'Nomor_KK': 'Nomor_KK', 'Alamat': 'Alamat', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_a00000019TRANSPORTASI_LN_1.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'Range', 'JENIS': 'TextEdit', 'FUNGSI': 'TextEdit', 'NAMOBJ': 'TextEdit', 'SUMBER': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_a00000032BATAS_ADM_AR_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'PROVINSI': 'TextEdit', 'KABUPATEN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'SUMBER': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_a00000031BATAS_ADM_LN_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'JENIS': 'TextEdit', 'STATUS': 'TextEdit', 'SUMBER': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_Data_RTLH_Nias_Barat_4.set('fieldImages', {'Nama_Lengk': 'TextEdit', 'Nomor_KTP': 'TextEdit', 'Nomor_KK': 'TextEdit', 'Alamat': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_a00000019TRANSPORTASI_LN_1.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'JENIS': 'no label', 'FUNGSI': 'no label', 'NAMOBJ': 'no label', 'SUMBER': 'no label', 'Shape_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Length': 'no label', });
lyr_a00000032BATAS_ADM_AR_2.set('fieldLabels', {'OBJECTID': 'no label', 'PROVINSI': 'no label', 'KABUPATEN': 'no label', 'KECAMATAN': 'inline label - always visible', 'SUMBER': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_a00000031BATAS_ADM_LN_3.set('fieldLabels', {'OBJECTID': 'no label', 'JENIS': 'no label', 'STATUS': 'no label', 'SUMBER': 'no label', 'Shape_Length': 'no label', });
lyr_Data_RTLH_Nias_Barat_4.set('fieldLabels', {'Nama_Lengk': 'no label', 'Nomor_KTP': 'no label', 'Nomor_KK': 'no label', 'Alamat': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_Data_RTLH_Nias_Barat_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});