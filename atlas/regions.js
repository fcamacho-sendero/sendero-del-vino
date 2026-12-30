const data=[
['Lodi',62,72,'Zinfandel|Cabernet Sauvignon|Chardonnay','Las brisas del Delta refrescan las tardes después de días cálidos.','Delta breezes cool the evenings after warm days.','Prueba un Zinfandel de viñas viejas. ¿Te recuerda a moras frescas o a mermelada?','Try an old-vine Zinfandel. Fresh blackberries or jam?','www.lodiwine.com'],
['Amador County',81,54,'Zinfandel|Barbera','Las laderas soleadas de la Sierra se refrescan por la noche.','Sunny foothills cool down at night.','Compara Barbera y Zinfandel. ¿Cuál te hace salivar más?','Compare Barbera and Zinfandel. Which makes your mouth water more?','amadorwine.com'],
['Clarksburg',52,46,'Chenin Blanc|Chardonnay','El aire fresco entra por el delta del río Sacramento.','Cool air flows inland through the Sacramento River Delta.','Busca notas de pera y manzana en un Chenin Blanc seco.','Look for pear and apple in dry Chenin Blanc.','www.clarksburgwinegrowers.com'],
['El Dorado',80,26,'Syrah|Zinfandel','La altitud y la orientación de las laderas influyen en la maduración.','Elevation and slope exposure influence ripening.','Busca notas de pimienta en un Syrah.','Look for pepper in a Syrah.','eldoradowines.org'],
['Napa Valley',26,39,'Cabernet Sauvignon|Chardonnay|Merlot|Petit Verdot','La bahía refresca los viñedos del sur. Hacia el norte las tardes suelen ser más cálidas.','The bay cools southern vineyards. Afternoons tend to be warmer farther north.','Pregunta qué aporta el Petit Verdot a una mezcla de Cabernet. Observa el color y los taninos.','Ask what Petit Verdot adds to a Cabernet blend. Notice the color and tannins.','napavintners.com/napa_valley/viticulture/grape_varieties/'],
['Los Carneros',27,63,'Pinot Noir|Chardonnay','El viento y la niebla de la bahía de San Pablo retrasan la maduración.','Wind and fog from San Pablo Bay slow ripening.','Compara un Chardonnay local con uno de Lodi. ¿Cuál te parece más fresco?','Compare a local Chardonnay with one from Lodi. Which feels fresher?','www.carneros.com/appellation'],
['Dry Creek Valley',17,21,'Zinfandel|Sauvignon Blanc','En este valle de Sonoma las tardes cálidas contrastan con las noches frescas.','Warm afternoons contrast with cool nights in this Sonoma valley.','Compara un Zinfandel local con uno de Lodi de la misma cosecha. Busca notas de especias.','Compare a local Zinfandel with one from Lodi of the same vintage. Look for spice.','www.drycreekvalley.org']];
const coords=[[-121.27,38.13],[-120.82,38.52],[-121.53,38.42],[-120.68,38.71],[-122.4,38.47],[-122.35,38.24],[-122.94,38.68]]
const regions=data.map(([name,,,g,es,en,tes,ten,url],i)=>({name,c:'US',x:coords[i][0],y:coords[i][1],g:g.split('|'),cl:[en,es],tip:[ten,tes],url}))
const countries={
US:['United States','Estados Unidos','discovercaliforniawines.com'],MX:['Mexico','México','uvayvino.org.mx'],AR:['Argentina','Argentina','www.winesofargentina.org'],CL:['Chile','Chile','www.winesofchile.org'],FR:['France','Francia','www.france.fr'],IT:['Italy','Italia','www.italia.it'],ES:['Spain','España','www.foodswinesfromspain.com'],PT:['Portugal','Portugal','winesofportugal.com'],DE:['Germany','Alemania','www.winesofgermany.com'],AT:['Austria','Austria','www.austrianwine.com'],GR:['Greece','Grecia','winesofgreece.org'],HR:['Croatia','Croacia','croatia.hr'],GE:['Georgia','Georgia','wine.gov.ge'],ZA:['South Africa','Sudáfrica','www.wosa.co.za'],AU:['Australia','Australia','www.wineaustralia.com'],NZ:['New Zealand','Nueva Zelanda','www.nzwine.com']}
const climates=[
['Pacific air tempers the summer heat.','El aire del Pacífico modera el calor del verano.'],
['Warm, dry summers give way to cooler nights.','Los veranos cálidos y secos dan paso a noches frescas.'],
['Elevation brings cooler nights to these sunny vineyards.','La altitud refresca las noches en estos viñedos soleados.'],
['Ocean breezes and morning mist slow ripening.','La brisa marina y la niebla matutina retrasan la maduración.'],
['Atlantic air brings moisture and moderates temperatures.','El aire del Atlántico aporta humedad y suaviza las temperaturas.'],
['Cool conditions help grapes retain acidity as they ripen.','El clima fresco ayuda a conservar la acidez durante la maduración.'],
['Sun exposure on the slopes varies from vineyard to vineyard.','La exposición al sol cambia según la orientación de cada ladera.'],
['Warm summers and Mediterranean winds shape the growing season.','Los veranos cálidos y los vientos mediterráneos marcan el ciclo de la vid.'],
['Inland vineyards experience a marked contrast between summer and winter.','Los viñedos del interior viven un marcado contraste entre verano e invierno.'],
['Mountain shelter limits rainfall in the vineyards.','Las montañas protegen los viñedos de parte de la lluvia.'],
['Ocean winds cool the vines during warm summers.','Los vientos del océano refrescan las vides en los veranos cálidos.'],
['Dry summers and strong winds challenge the vines.','La vid se enfrenta a veranos secos y vientos fuertes.'],
['Summer humidity and rainfall influence harvest timing.','La humedad y las lluvias de verano influyen en la fecha de vendimia.']]
const rows=`US;Willamette Valley;-123.1;45.2;5;Pinot Noir,Chardonnay;www.oregonwine.org
US;Walla Walla Valley;-118.34;46.02;8;Syrah,Cabernet Sauvignon;www.wallawallawine.com
US;Paso Robles;-120.69;35.63;1;Zinfandel,Cabernet Sauvignon,Syrah
US;Santa Barbara County;-120.21;34.66;0;Pinot Noir,Chardonnay,Syrah
MX;Valle de Guadalupe;-116.59;32.06;0;Nebbiolo,Cabernet Sauvignon,Tempranillo
MX;Parras de la Fuente;-102.18;25.44;2;Chardonnay,Cabernet Sauvignon,Shiraz;madero.com
MX;Querétaro;-99.9;20.66;2;Chardonnay,Pinot Noir;freixenetmexico.com.mx
AR;Mendoza;-68.9;-33.04;2;Malbec,Cabernet Sauvignon,Bonarda
AR;Cafayate;-65.97;-26.07;2;Torrontés,Malbec
CL;Maipo;-70.66;-33.71;1;Cabernet Sauvignon,Carménère
CL;Colchagua;-71.35;-34.64;1;Carménère,Syrah,Cabernet Sauvignon
CL;Casablanca;-71.41;-33.32;3;Sauvignon Blanc,Chardonnay,Pinot Noir
FR;Bordeaux;-0.44;44.92;4;Merlot,Cabernet Sauvignon,Petit Verdot;www.bordeaux.com
FR;Bourgogne;4.84;47.01;8;Pinot Noir,Chardonnay;www.bourgogne-wines.com
FR;Champagne;3.96;49.04;5;Chardonnay,Pinot Noir,Meunier;www.champagne.fr
FR;Alsace;7.32;48.1;9;Riesling,Gewürztraminer;www.vinsalsace.com
FR;Loire Valley;0.17;47.27;6;Chenin Blanc,Cabernet Franc,Sauvignon Blanc
FR;Southern Rhône;4.81;44.12;7;Grenache,Syrah,Mourvèdre;www.vins-rhone.com
FR;Cahors;1.25;44.48;6;Malbec,Merlot
IT;Piemonte;7.98;44.64;6;Nebbiolo,Barbera
IT;Toscana;11.28;43.47;6;Sangiovese,Merlot,Cabernet Sauvignon
IT;Veneto;11.14;45.52;6;Corvina,Glera,Garganega
IT;Puglia;17.63;40.4;7;Primitivo,Negroamaro
IT;Sicilia;14.02;37.49;7;Nero d’Avola,Grillo
ES;Rioja;-2.6;42.48;6;Tempranillo,Garnacha
ES;Ribera del Duero;-3.72;41.64;2;Tempranillo,Albillo Mayor
ES;Rías Baixas;-8.8;42.5;4;Albariño
ES;Priorat;0.78;41.19;6;Garnacha,Cariñena
AU;Barossa Valley;138.96;-34.52;1;Shiraz,Grenache
AU;Margaret River;115.07;-33.95;10;Cabernet Sauvignon,Chardonnay
AU;Hunter Valley;151.3;-32.77;12;Semillon,Shiraz
NZ;Marlborough;173.87;-41.52;9;Sauvignon Blanc,Pinot Noir
NZ;Central Otago;169.2;-45.1;8;Pinot Noir,Riesling
PT;Douro;-7.54;41.17;6;Touriga Nacional,Touriga Franca
PT;Vinho Verde;-8.44;41.68;4;Alvarinho,Loureiro
DE;Mosel;7.08;49.93;6;Riesling
DE;Rheingau;8.03;50.01;6;Riesling,Spätburgunder
ZA;Stellenbosch;18.86;-33.94;10;Cabernet Sauvignon,Chenin Blanc,Pinotage
ZA;Swartland;18.77;-33.46;1;Syrah,Chenin Blanc
AT;Wachau;15.44;48.39;6;Grüner Veltliner,Riesling
GR;Santorini;25.45;36.38;11;Assyrtiko
HR;Dalmatia;16.32;43.55;7;Tribidrag,Plavac Mali
GE;Kakheti;45.55;41.92;8;Saperavi,Rkatsiteli`
for(const row of rows.split('\n')){
 const [c,name,x,y,k,g,url]=row.split(';')
 regions.push({name,c,x:+x,y:+y,cl:climates[k],g:g.split(','),url:url||countries[c][2]})
}
