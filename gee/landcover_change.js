// Land cover change 2019-2024, Tanggamus Regency, Lampung
// Data: MapBiomas Indonesia Collection 4. Paste into the GEE Code Editor.
var ASSET = 'projects/mapbiomas-public/assets/indonesia/lulc/collection4/mapbiomas_indonesia_collection4_coverage_v2';
var START = 2019, END = 2024;

// Regency boundary. For KPH Batutegi, replace with your own uploaded boundary asset.
var aoi = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM1_NAME', 'Lampung'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Tanggamus'));

var codes = [3, 5, 76, 13, 40, 35, 9, 21, 30, 24, 25, 31, 33, 27];
var names = ['Forest Formation', 'Mangrove', 'Peat Swamp Forest', 'Non-Forest Vegetation',
  'Rice Paddy', 'Oil Palm', 'Pulpwood Plantation', 'Other Agriculture', 'Mining Pit',
  'Urban Area', 'Other Non-Vegetation', 'Aquaculture', 'River/Lake/Ocean', 'Not Observed'];
var colors = ['1f8d49', '04381d', '2f7360', 'd89f5c', 'f272c2', '9065d0', '7a5900',
  'ffefc3', '9c0027', 'd4271e', 'db4d4f', '091077', '2532e4', 'ffffff'];

var lulc = ee.Image(ASSET);
var index = ee.List.sequence(0, codes.length - 1);
function yearImage(y) {
  return lulc.select('classification_' + y).clip(aoi);
}
function show(y) {
  Map.addLayer(yearImage(y).remap(codes, index),
    {min: 0, max: codes.length - 1, palette: colors}, 'Land cover ' + y);
}

Map.centerObject(aoi, 10);
show(START);
show(END);

var forest = [3, 5, 76];
var ones = [1, 1, 1];
var before = yearImage(START).remap(forest, ones, 0);
var after = yearImage(END).remap(forest, ones, 0);
var loss = before.eq(1).and(after.eq(0)).selfMask();
Map.addLayer(loss, {palette: ['ff0000']}, 'Forest loss');

// Area per class (hectares)
function areaTable(y) {
  var groups = ee.List(ee.Image.pixelArea().divide(1e4).addBands(yearImage(y))
    .reduceRegion({
      reducer: ee.Reducer.sum().group({groupField: 1, groupName: 'code'}),
      geometry: aoi.geometry(), scale: 30, maxPixels: 1e10
    }).get('groups'));
  return ee.FeatureCollection(groups.map(function (g) {
    g = ee.Dictionary(g);
    var code = ee.Number(g.get('code'));
    var name = ee.Dictionary.fromLists(
      codes.map(String), names).get(code.format('%d'), 'Unknown');
    return ee.Feature(null, {year: y, code: code, class_name: name, area_ha: g.get('sum')});
  }));
}

var table = areaTable(START).merge(areaTable(END));
print('Area by class (ha)', table);
Export.table.toDrive({
  collection: table,
  description: 'tanggamus_landcover_area',
  fileFormat: 'CSV',
  selectors: ['year', 'code', 'class_name', 'area_ha']
});
