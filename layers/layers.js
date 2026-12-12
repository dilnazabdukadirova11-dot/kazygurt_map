var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'Виды культур',
                interactive: true,
    title: 'Виды культур<br />\
    <img src="styles/legend/_1_0.png" /> Люцерна<br />\
    <img src="styles/legend/_1_1.png" /> Озимая пшеница<br />\
    <img src="styles/legend/_1_2.png" /> Пар<br />\
    <img src="styles/legend/_1_3.png" /> Сафлор<br />\
    <img src="styles/legend/_1_4.png" /> Яровая пшеница<br />\
    <img src="styles/legend/_1_5.png" /> <все другие значения><br />' });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Населенные пункты',
                interactive: true,
    title: 'Населенные пункты<br />\
    <img src="styles/legend/_2_0.png" /> Населенный пункт<br />\
    <img src="styles/legend/_2_1.png" /> Районный центр<br />\
    <img src="styles/legend/_2_2.png" /> <все другие значения><br />' });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: 'Водоемы',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> Водоемы'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'Граница С.О',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> Граница С.О'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'Граница района',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> Граница района'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'Структура посевов',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> Структура посевов'
            });
var format__7 = new ol.format.GeoJSON();
var features__7 = format__7.readFeatures(json__7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__7.addFeatures(features__7);
var lyr__7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__7, 
                style: style__7,
                popuplayertitle: 'Граница РК',
                interactive: true,
                title: '<img src="styles/legend/_7.png" /> Граница РК'
            });
var group_ = new ol.layer.Group({
                                layers: [lyr__1,lyr__2,lyr__3,lyr__4,lyr__5,lyr__6,lyr__7,],
                                fold: 'open',
                                title: 'Новый составной слой'});

lyr_OSMStandard_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);lyr__7.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_];
lyr__1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Район': 'Район', 'Кадастровый_квартал': 'Кадастровый_квартал', 'cad_num': 'cad_num', 'District': 'District', 'Учетный_квартал': 'Учетный_квартал', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'rayon': 'rayon', 'crops': 'crops', 'rural': 'rural', 'Kultura': 'Kultura', 'rural_name': 'rural_name', });
lyr__2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'id': 'id', 'name': 'name', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'type': 'type', });
lyr__3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'name': 'name', });
lyr__4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Назва': 'Назва', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'Лист4$.ozim': 'ozim', 'Лист4$.lyuc': 'lyuc', 'Лист4$.saflor': 'saflor', 'Лист4$.par': 'par', 'Лист4$.yarov': 'yarov', 'Лист4$.itogo': 'itogo', 'Лист4$.posevy': 'posevy', });
lyr__5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr__6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Назва': 'Назва', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'Лист4$.ozim': 'ozim', 'Лист4$.lyuc': 'lyuc', 'Лист4$.saflor': 'saflor', 'Лист4$.par': 'par', 'Лист4$.yarov': 'yarov', 'Лист4$.itogo': 'itogo', 'Лист4$.posevy': 'posevy', });
lyr__7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', });
lyr__1.set('fieldImages', {'OBJECTID': '', 'Район': '', 'Кадастровый_квартал': '', 'cad_num': '', 'District': '', 'Учетный_квартал': '', 'Shape_Length': '', 'Shape_Area': '', 'rayon': '', 'crops': '', 'rural': '', 'Kultura': '', 'rural_name': '', });
lyr__2.set('fieldImages', {'OBJECTID': '', 'id': '', 'name': '', 'Shape_Length': '', 'Shape_Area': '', 'type': '', });
lyr__3.set('fieldImages', {'OBJECTID': '', 'SHAPE_Length': '', 'SHAPE_Area': '', 'name': '', });
lyr__4.set('fieldImages', {'OBJECTID': '', 'Id': '', 'Назва': '', 'Shape_Length': '', 'Shape_Area': '', 'Лист4$.ozim': '', 'Лист4$.lyuc': '', 'Лист4$.saflor': '', 'Лист4$.par': '', 'Лист4$.yarov': '', 'Лист4$.itogo': '', 'Лист4$.posevy': '', });
lyr__5.set('fieldImages', {'OBJECTID': '', 'Shape_Length': '', 'Shape_Area': '', });
lyr__6.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'Назва': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'Лист4$.ozim': 'TextEdit', 'Лист4$.lyuc': 'TextEdit', 'Лист4$.saflor': 'TextEdit', 'Лист4$.par': 'TextEdit', 'Лист4$.yarov': 'TextEdit', 'Лист4$.itogo': 'TextEdit', 'Лист4$.posevy': 'TextEdit', });
lyr__7.set('fieldImages', {'OBJECTID': '', 'SHAPE_Length': '', });
lyr__1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Район': 'inline label - visible with data', 'Кадастровый_квартал': 'inline label - visible with data', 'cad_num': 'inline label - visible with data', 'District': 'hidden field', 'Учетный_квартал': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', 'rayon': 'hidden field', 'crops': 'inline label - visible with data', 'rural': 'inline label - visible with data', 'Kultura': 'header label - visible with data', 'rural_name': 'no label', });
lyr__2.set('fieldLabels', {'OBJECTID': 'hidden field', 'id': 'hidden field', 'name': 'header label - visible with data', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', 'type': 'inline label - visible with data', });
lyr__3.set('fieldLabels', {'OBJECTID': 'hidden field', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', 'name': 'header label - visible with data', });
lyr__4.set('fieldLabels', {'OBJECTID': 'hidden field', 'Id': 'hidden field', 'Назва': 'header label - visible with data', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', 'Лист4$.ozim': 'inline label - visible with data', 'Лист4$.lyuc': 'inline label - visible with data', 'Лист4$.saflor': 'inline label - visible with data', 'Лист4$.par': 'inline label - visible with data', 'Лист4$.yarov': 'inline label - visible with data', 'Лист4$.itogo': 'hidden field', 'Лист4$.posevy': 'hidden field', });
lyr__5.set('fieldLabels', {'OBJECTID': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr__6.set('fieldLabels', {'OBJECTID': 'hidden field', 'Id': 'hidden field', 'Назва': 'header label - visible with data', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', 'Лист4$.ozim': 'inline label - visible with data', 'Лист4$.lyuc': 'inline label - visible with data', 'Лист4$.saflor': 'inline label - visible with data', 'Лист4$.par': 'inline label - visible with data', 'Лист4$.yarov': 'inline label - visible with data', 'Лист4$.itogo': 'hidden field', 'Лист4$.posevy': 'hidden field', });
lyr__7.set('fieldLabels', {'OBJECTID': 'hidden field', 'SHAPE_Length': 'hidden field', });
lyr__7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});