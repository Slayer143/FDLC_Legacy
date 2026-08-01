define("MapsModule", ["MapsModuleResources", "ServiceHelper", "ModalBox", "MapsHelper",
		"OsmMapsModule", "css!MapsModule"],
	function(resources, ServiceHelper, ModalBox, MapsHelper) {
		var L = window.L;

		/**
		 * @class Terrasoft.configuration.FieldForceMapsModule
		 * Class FieldForceMapsModule provides methods for create map.
		 */
		Ext.define("Terrasoft.configuration.MapsModule", {
			alternateClassName: "Terrasoft.MapsModule",
			extend: "Terrasoft.OsmMapsModule",
			values: {

				/**
				 * Current coordinates.
				 */
				Coordinates: {
					gpsN: null,
					gpsE: null,
					isFromGeoService: false
				},

				/**
				 * Routes.
				 * @protected
				 * @type {Array}
				 */
				Routes: [],

				/**
				 * The value of rotation of the marker with same coordinates.
				 * @type {Number}.
				 */
				ShiftAngle: 30,

				/**
				 * Массив с дополнительными стилями отображения маршрута, можно указать цвет и URL маркера.
				 * Пример: RoutesConfig: [{ color: "black", marker: null }].
				 * @type {Array}.
				 */
				RoutesConfig: [
					{
						color: "#34be34",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerSunday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerSundayCurrentLocation)
					},
					{
						color: "#06bdb6",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerMonday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerMondayCurrentLocation)
					},
					{
						color: "#4288f0",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerTuesday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerTuesdayCurrentLocation)
					},
					{
						color: "#ffad00",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerWednesday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerWednesdayCurrentLocation)
					},
					{
						color: "#f35338",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerThursday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerThursdayCurrentLocation)
					},
					{
						color: "#3db3e3",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerFriday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerFridayCurrentLocation)
					},
					{
						color: "#7e7efd",
						marker: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerSaturday),
						startMarker: Terrasoft.ImageUrlBuilder
							.getUrl(resources.localizableImages.DayMarkerSaturdayCurrentLocation)
					}
				],

				/**
				 * Цвет маршрута по умолчанию.
				 * @type {Array}.
				 */
				DefaultRouteColor: "blue",

				/**
				 * URL маркера по умолчанию.
				 * @type {Array}.
				 */

				DefaultMarkerUrl: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages.DayMarkerMonday),

				/**
				 * URL маркера начала маршрута по умолчанию.
				 * @type {Array}.
				 */
				DefaultStartRouteMarkerUrl: Terrasoft.ImageUrlBuilder.getUrl(resources.localizableImages
					.DayMarkerMondayCurrentLocation),

				/**
				 * Сохраненные результаты ответа сервиса геокодирования Nominatim.
				 * @type {Array}.
				 */
				SavedNominatimResponses: [],

				/**
				 * Сохраненные результаты ответа сервиса геокодирования Yournavigation.
				 * @type {Array}.
				 */
				SavedRouteResponses: []
			},
			messages: {
				"GetMapsConfig": {
					mode: this.Terrasoft.MessageMode.PTP,
					direction: this.Terrasoft.MessageDirectionType.PUBLISH
				},
				"SetMapsConfig": {
					mode: this.Terrasoft.MessageMode.PTP,
					direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
				},
				"CloseMap": {
					"mode": this.Terrasoft.MessageMode.PTP,
					"direction": this.Terrasoft.MessageDirectionType.PUBLISH
				},
				"GetGpsData": {
					"mode": this.Terrasoft.MessageMode.PTP,
					"direction": this.Terrasoft.MessageDirectionType.SUBSCRIBE
				},
				"AfterRenderMap": {
					"mode": this.Terrasoft.MessageMode.PTP,
					"direction": this.Terrasoft.MessageDirectionType.PUBLISH
				}
			},
			methods: {

				/**
				 * Отправляет сообщение закрытия карты.
				 */
				closeMap: function() {
					this.sandbox.publish("CloseMap", null, [this.sandbox.id]);
				},

				/**
				 * Устанавливает GPS координаты для адреса в кэше.
				 * @protected
				 * @param {Object} config Объект с данными для установки значений.
				 * @param {String} config.country Название страны.
				 * @param {String} config.city Название города.
				 * @param {String} config.address Адрес.
				 * @param {Number} config.gpsN Долгота.
				 * @param {Number} config.gpsE Широта.
				 */
				setAddressCoordinatesToCache: function(config) {
					config = config || {
						country: null,
						city: null,
						address: null,
						gpsN: 0,
						gpsE: 0
					};
					var savedNominatimResponses = this.get("SavedNominatimResponses");
					var isSaved = false;
					for (var j = 0, jln = savedNominatimResponses.length; j < jln; j++) {
						var savedValue = savedNominatimResponses[j];
						if (config.country === savedValue.country && config.city === savedValue.city &&
							config.address === savedValue.address) {
							savedValue.gpsN = config.gpsN;
							savedValue.gpsE = config.gpsE;
							isSaved = true;
							break;
						}
					}
					if (!isSaved) {
						savedNominatimResponses.push({
							country: config.country,
							city: config.city,
							address: config.address,
							gpsN: config.gpsN,
							gpsE: config.gpsE
						});
					}
					this.set("SavedNominatimResponses", savedNominatimResponses);
				},

				/**
				 * Возвращает GPS координаты для адреса из кэша или null если не найдено.
				 * @protected
				 * @param {Object} config Объект с данными адреса.
				 * @param {String} config.country Название страны.
				 * @param {String} config.city Название города.
				 * @param {String} config.address Адрес.
				 * @return {Object|null} result
				 * @return {Number} result.gpsN Долгота.
				 * @return {Number} result.gpsE Широта.
				 */
				getAddressCoordinatesFromCache: function(config) {
					var savedNominatimResponses = this.get("SavedNominatimResponses");
					var result = null;
					for (var j = 0, jln = savedNominatimResponses.length; j < jln; j++) {
						var savedValue = savedNominatimResponses[j];
						if (config.country === savedValue.country && config.city === savedValue.city &&
							config.address === savedValue.address) {
							result = {
								gpsN: savedValue.gpsN,
								gpsE: savedValue.gpsE
							};
							break;
						}
					}
					return result;
				},

				/**
				 * Возвращает функцию обратного вызова получения координат при успешном выполении запроса.
				 * @private
				 * @param {Number} index Индекс адреса в массиве.
				 * @param {Array} items Массив с объектами адресов.
				 * @param {Function} callback Функция выполняемая после получения всех адресов списка.
				 * @param {Object} context Контекст выполнения функции обратного вызова.
				 * @return {Function} Функция обратного вызова.
				 */
				getAddressGettingSuccessCallback: function(index, items, callback, context) {
					var me = this;
					return function(result) {
						var item = items[index];
						item.isLoaded = true;
						if (result.length) {
							result = result[0];
							item.gpsN = result.lat;
							item.gpsE = result.lon;
							me.setAddressCoordinatesToCache({
								country: item.address[0],
								city: item.address[2],
								address: item.address[3],
								gpsN: item.gpsN,
								gpsE: item.gpsE
							});
						}
						me.checkLoadedAddresses(items, callback, context);
					};
				},

				/**
				 * Проверка загрузки всех данных для адресов, выполняет callback функцию если все данные получены.
				 * @private
				 * @param {Array} items Массив с объектами адресов.
				 * @param {Function} callback Функция выполняемая после получения всех адресов списка.
				 * @param {Object} context Контекст выполнения функции обратного вызова.
				 */
				checkLoadedAddresses: function(items, callback, context) {
					var loadedItems = items.filter(function(item) {
						return item.isLoaded === true;
					});
					if (loadedItems.length === items.length) {
						callback.call(context, items);
					}
				},

				/**
				 * Возвращает функцию обратного вызова получения координат при ошибке выполения запроса.
				 * @private
				 * @param {String} cityUrl URL запроса координат для города.
				 * @param {Number} index Индекс адреса в массиве.
				 * @param {Array} items Массив с объектами адресов.
				 * @param {Function} successCallback Функция обратного вызова при успешном выполнении запроса.
				 * @param {Function} callback Функция выполняемая после получения всех адресов списка.
				 * @param {Object} context Контекст выполнения функции обратного вызова.
				 * @return {Function} Функция обратного вызова.
				 */
				getAddressGettingErrorCallback: function(cityUrl, index, items, successCallback, callback, context) {
					return function() {
						Ext.Ajax.request({
							url: cityUrl,
							scope: this,
							success: function(response) {
								if (response.status === 200) {
									var result = [];
									try {
										result = JSON.parse(response.responseText);
										successCallback(result);
									} catch (e) {
										items[index].isLoaded = true;
										this.checkLoadedAddresses(items, callback, context);
									}
								}
							},
							failure: function() {
								items[index].isLoaded = true;
								this.checkLoadedAddresses(items, callback, context);
							}
						});
					};
				},

				/**
				 * Выполняет запрос получения координат.
				 * @private
				 * @param {String} url URL запроса координат для города.
				 * @param {Function} successCallback Функция обратного вызова при успешном выполнении запроса.
				 * @param {Function} errorCallback Функция обратного вызова при ошибке выполнения запроса.
				 */
				sendAddressRequest: function(url, successCallback, errorCallback) {
					Ext.Ajax.request({
						url: url,
						scope: this,
						success: function(response) {
							if (response.status === 200) {
								var result = [];
								var isError = false;
								try {
									result = JSON.parse(response.responseText);
								} catch (e) {
									isError = true;
								}
								if (isError || !result.length) {
									errorCallback();
								} else {
									successCallback(result);
								}
							}
						},
						failure: errorCallback
					});
				},

				/**
				 * Получение GPS координат для массива адресов.
				 * @public
				 * @param {Array} addresses Массив с адресами.
				 * @param {Function} callback Функция обратного вызова.
				 * @param {Object} context Контекст выполнения функции обратного вызова.
				 */
				getGpsDataForAddresses: function(addresses, callback, context) {
					var isLoading = false;
					for (var i = 0, ln = addresses.length; i < ln; i++) {
						addresses[i] = {
							address: addresses[i],
							gpsN: null,
							gpsE: null,
							isLoaded: false
						};
						if (!addresses[i].gpsN || !addresses[i].gpsE) {
							var item = addresses[i];
							var cachedValue = this.getAddressCoordinatesFromCache({
								country: item.address[0],
								city: item.address[2],
								address: item.address[3]
							});
							if (!cachedValue) {
								var url = "https://nominatim.openstreetmap.org/search?format=json";
								var cityUrl;
								url += item.address[0] ? "&country=" + encodeURIComponent(item.address[0]) : "";
								url += item.address[2] ? "&city=" + encodeURIComponent(item.address[2]) : "";
								cityUrl = url;
								url += item.address[3] ? "&street=" + encodeURIComponent(item.address[3]) : "";
								var successCallback = this.getAddressGettingSuccessCallback(i, addresses, callback,
									context);
								var errorCallback = this.getAddressGettingErrorCallback(cityUrl, i, addresses,
									successCallback, callback, context);
								this.sendAddressRequest(url, successCallback, errorCallback);
								isLoading = true;
							} else {
								addresses[i].gpsN = cachedValue.gpsN;
								addresses[i].gpsE = cachedValue.gpsE;
								addresses[i].isLoaded = true;
							}

						}
					}
					if (!isLoading) {
						callback.call(context, addresses);
					}
				},

				/**
				 * Добавляет новый маршрут.
				 * @param {Object} routeObjects Объект со свойствами маршрута.
				 */
				addRoute: function(routeObjects) {
					var routes = this.get("Routes");
					if (!this.Ext.isArray(routes)) {
						routes = [];
					}
					if (routeObjects) {
						routes.push(routeObjects);
					}
					this.set("Routes", routes);
				},

				/**
				 * Добавляет массив координат для построения маршрута.
				 * @param {Object} route Маршрут.
				 * @param {Object} defaultPosition Объект с текущими координатами.
				 * @param {Number} uniqueIdentify Уникальный идентификатор карты для текущего маршрута.
				 * @param {Function} callback Функция вызываемая после получения координат.
				 * @param {Object} context Контекст выполнения callback функции.
				 */
				setPolylineCoordinateForRoute: function(route, defaultPosition, uniqueIdentify, callback, context) {
					var isFromGeoService = defaultPosition.isFromGeoService || false;
					var subroutes = [];
					var addresses = route.addresses;
					if (!isFromGeoService) {
						addresses.splice(0, 1);
					}
					var subroutesArrayLength = addresses.length - 1;
					var loadingState = {
						loadedSubroutes: 0,
						isError: false
					};
					route.points = [];
					for (var i = 0; i <= subroutesArrayLength; i++) {
						var gpsN = addresses[i].gpsN;
						var gpsE = addresses[i].gpsE;
						if (addresses[i].isStartMarker) {
							gpsN = gpsN || defaultPosition.gpsN;
							gpsE = gpsE || defaultPosition.gpsE;
						}
						var gpsData = [gpsN, gpsE];
						if (i > 0) {
							var item = subroutes[i - 1];
							var startPoint = item.startPoint;
							item.endPoint = gpsData;
							if (startPoint[0] !== gpsData[0] || startPoint[1] === gpsData[1]) {
								var callBackConfig = {
									subroutes: subroutes,
									item: item,
									subroutesArrayLength: subroutesArrayLength,
									loadingState: loadingState,
									route: route,
									uniqueIdentify: uniqueIdentify
								};
								var result = this.setRouteResultFromCache(startPoint, gpsData, callBackConfig,
									callback, context);
								if (!result) {
									var serviceCallback = this.makeServiceCallback({
										startPoint: startPoint,
										endPoint: gpsData,
										routeConfig: callBackConfig,
										callback: callback,
										context: context
									});
									ServiceHelper.callService(
										"NavigationRouteService", 
										"GetNavigationRoute", 
										serviceCallback, {
											startLat: startPoint[0],
											startLon: startPoint[1],
											endLat: gpsData[0],
											endLon: gpsData[1],
									}, this);
								}
							}
						}
						subroutes.push({
							startPoint: gpsData,
							endPoint: [],
							servicePoints: []
						});
					}
				},

				/**
				 * Проверяет количество загруженных маршрутов.
				 * @param {Object} config Объект с данными о маршруте.
				 * @param {Function} callback Функция вызываемая после получения координат для всего маршрута.
				 * @param {Object} context Контекст выполнения callback функции.
				 */
				checkLoadedSubroutes: function(config, callback, context) {
					if (config.loadingState.loadedSubroutes === config.subroutesArrayLength) {
						if (!config.loadingState.isError) {
							var points = [];
							for (var j = 0, ln = config.subroutes.length; j < ln; j++) {
								points = points.concat(config.subroutes[j].servicePoints);
							}
							config.route.points = points;
						}
						if (this.Ext.isFunction(callback)) {
							callback.call(context, !config.loadingState.isError, config.route, config.uniqueIdentify);
						}
					}
				},

				/**
				 * Устанавливает координаты для подмаршрута и сохраненных и возвращает статус: true - координаты
				 * установлены, false - координаты не найдены.
				 * @param {Array} startPoint Массив с двумя значениями координат начальной точки маршрута.
				 * @param {Array} endPoint Массив с двумя значениями координат конечной точки маршрута.
				 * @param {Object} config Объект с данными о маршруте.
				 * @param {Function} callback Функция вызываемая после получения координат для всего маршрута.
				 * @param {Object} context Контекст выполнения callback функции.
				 * @return {Boolean} isFound Статус установки координат.
				 */
				setRouteResultFromCache: function(startPoint, endPoint, config, callback, context) {
					var savedRouteResponses = this.get("SavedRouteResponses");
					var isFound = false;
					for (var s = 0, ln = savedRouteResponses.length; s < ln; s++) {
						var savedRoute = savedRouteResponses[s];
						if (savedRoute.startPoint[0] === startPoint[0] && savedRoute.startPoint[1] === startPoint[1] &&
								savedRoute.endPoint[0] === endPoint[0] && savedRoute.endPoint[1] === endPoint[1]) {
							config.loadingState.loadedSubroutes++;
							config.item.servicePoints = savedRoute.coordinates;
							this.checkLoadedSubroutes(config, callback, context);
							isFound = true;
							break;
						}
					}
					return isFound;
				},

				/**
				 * Генерирует callback функцию для сервиса получения координат.
				 * @param {Object} config Конфигурационный объект с входящими параметрами
				 * @param {Array} config.startPoint Массив с двумя значениями координат начальной точки маршрута.
				 * @param {Array} config.endPoint Массив с двумя значениями координат конечной точки маршрута.
				 * @param {Object} config.routeConfig Объект с данными о маршруте.
				 * @param {Function} config.callback Функция вызываемая после получения координат для всего маршрута.
				 * @param {Object} config.context Контекст выполнения callback функции.
				 * @return {Function} Функция обратного вызова, выполянемая после получения ответа сервиса.
				 */
				makeServiceCallback: function(config) {
					return function(response) {
						var routeConfig = config.routeConfig;
						routeConfig.loadingState.loadedSubroutes++;
						if (!response.success) {
							routeConfig.loadingState.isError = true;
							this.checkLoadedSubroutes(routeConfig, config.callback, config.context);
							return;
						}
						routeConfig.item.servicePoints = response.coordinates;
						var savedRouteResponses = this.get("SavedRouteResponses");
						savedRouteResponses.unshift({
							startPoint: this.Ext.Array.clone(config.startPoint),
							endPoint: this.Ext.Array.clone(config.endPoint),
							coordinates: this.Ext.Array.clone(routeConfig.item.servicePoints)
						});
						if (savedRouteResponses.length > 200) {
							savedRouteResponses.pop();
						}
						this.set("SavedRouteResponses", savedRouteResponses);
						this.checkLoadedSubroutes(routeConfig, config.callback, config.context);
					};
				},

				/**
				 * Заполняет массив данных с существующими адресами.
				 * @param {Object} item Объект маркера маршрута.
				 * @param {Array} mapsItems Данные, которые будут отображены на карте.
				 * @param {Number} configIndex Индекс для #RoutesConfig, если -1 #RoutesConfig не используется.
				 */
				addMarkerUsingMapsDataItem: function(item, mapsItems, configIndex) {
					var isStartMarker = item.isStartMarker;
					if ((item.gpsN && item.gpsE) || isStartMarker) {
						var geoObject = [
							{
								lat: item.gpsN,
								lon: item.gpsE
							}
						];
						geoObject.content = item.content;
						geoObject.useDragMarker = item.useDragMarker;
						if (item.markerIndex) {
							geoObject.markerIndex = item.markerIndex;
						}
						if (isStartMarker) {
							geoObject.isStartMarker = isStartMarker;
						}
						if (configIndex >= 0) {
							geoObject.configIndex = configIndex;
						}
						if (!item.hidden) {
							this.addMarker(geoObject);
						}
					} else {
						mapsItems.push(item);
					}
				},

				/**
				 * Проверяет данные для отображения на карте на существование адреса и проверяет наличие маршрутов.
				 * @param {Array} mapsItems Данные, которые будут отображены на карте.
				 * @param {Array} mapData Входные данные для отображения на карте.
				 * @return {Boolean} Результат проверки существования адреса.
				 */
				checkMapsData: function(mapsItems, mapData) {
					this.set("Routes", []);
					this.set("Markers", []);
					if (mapData.useDefaultLocation) {
						this.finallyRender.call(this.parentScope, this);
						this.renderMap(null, [0, 0]);
						MapsHelper.hideMask();
						return false;
					}
					Terrasoft.each(mapData.mapsData, function(item) {
						if (!this.Ext.isEmpty(item.address)) {
							this.addMarkerUsingMapsDataItem(item, mapsItems);
						}
						if (!this.Ext.isEmpty(item.addresses)) {
							this.addRoute(item);
							var addresses = item.addresses;
							for (var i = 0, ln = addresses.length; i < ln; i++) {
								if (item.configIndex >= 0) {
									this.addMarkerUsingMapsDataItem(addresses[i], mapsItems, item.configIndex);
								} else {
									this.addMarkerUsingMapsDataItem(addresses[i], mapsItems);
								}
							}
						}
					}, this);
					var markers = this.get("Markers") || [];
					if (mapsItems.length === 0 && markers.length === 0) {
						this.showInformationDialog(resources.localizableStrings.DataWithoutAddresses);
						MapsHelper.hideMask();
						return false;
					}
					return true;
				},

				/**
				 * Получение callback функцию обработки результата получения координат маршрута.
				 * @param {Object} map Объект карты.
				 * @param {Object} group Объект группы объектов карты.
				 */
				getOneRouteCoordinatesCallback: function(map, group) {
					return function(success, route, uniqueIdentify) {
						if (success) {
							if (map.uniqueIdentify === uniqueIdentify && !route.isError) {
								var opacity = route.opacity || 0.5;
								var polyline = L.polyline([], {
									opacity: opacity
								});
								var color = this.get("DefaultRouteColor");
								if (route.configIndex >= 0) {
									var routesConfig = this.get("RoutesConfig");
									var configIndex = route.configIndex;
									if (routesConfig[configIndex] && routesConfig[configIndex].color) {
										color = routesConfig[configIndex].color;
									}
								} else if (route.color) {
									color = route.color;
								}
								polyline.options.color = color;
								for (var i = 0, lnp = route.points.length; i < lnp; i++) {
									polyline.addLatLng({
										lat: route.points[i][1],
										lng: route.points[i][0]
									});
								}
								group.addLayer(polyline);
							}
						} else {
							route.isError = true;
						}
					};
				},

				/**
				 * Поворачивает маркеры с одинаковыми координатами вокруг координаты.
				 * @param {Array} inputMarkers Входной массив маркеров.
				 * @param {Number} step Угол поворота.
				 * @return {Array} Откорректированный массив маркеров.
				 */
				rotateSimilarMarker: function(inputMarkers, step) {
					var outputMarkers = [];
					var groups = [];
					inputMarkers.forEach(function(item) {
						var geoObject = item._latlng;
						var index = arguments[1];
						var lat = geoObject.lat;
						var lng = geoObject.lng;
						var groupIndex = -1;
						for (var j = 0; j < index; j++) {
							var outItem = inputMarkers[j];
							if ((outItem._latlng.lat === lat) && (outItem._latlng.lng === lng)) {
								groupIndex = outItem.groupIndex;
								break;
							}
						}
						if (groupIndex < 0) {
							groupIndex = groups.length;
							groups.push([index]);
						} else {
							groups[groupIndex].push(index);
						}
						item.groupIndex = groupIndex;
					});
					for (var i = 0, ln = groups.length; i < ln; i++) {
						var group = groups[i];
						var groupCount = group.length;
						var item;
						if (groupCount === 1) {
							item = inputMarkers[group[0]];
							item.options.icon.options.html = item.options.icon.options.html.replace("__styles", "");
							outputMarkers.push(item);
						} else {
							var startAngle = -1 * (groupCount - 1) * step / 2;
							for (var j = 0; j < groupCount; j++) {
								item = inputMarkers[group[j]];
								var rotate = startAngle + j * step;
								item.options.icon.options.html = item.options.icon.options.html.replace("__styles",
									"transform-origin: 115% 80%; transform: rotate(" + rotate + "deg)");
								outputMarkers.push(item);
							}
						}
					}
					return outputMarkers;
				},

				/**
				 * Map's render.
				 * @param {Function} callback Callback function.
				 * @param {Array} locationView Coordinates.
				 */
				renderMap: function(callback, locationView) {
					var map = this.get("LeafletMap");
					this.getCurrentPosition(map, function(defaultPosition) {
						var group = this.get("LeafletGroup");
						if (this.Ext.isEmpty(map)) {
							map = L.map(this.get("MapContainerId"));
							L.tileLayer(this.get("MapTiles"), {
								attribution: this.get("MapAttribution")
							}).addTo(map);
							map.on("resize", this.normalizeSizeMap, this);
						}
						if (!this.Ext.isEmpty(locationView)) {
							map.setView(locationView, this.get("ScaleSize"));
							this.set("LeafletMap", map);
							this.set("Markers", []);
							this.set("Routes", []);
							if (!this.Ext.isEmpty(group)) {
								group.clearLayers();
							}
							return;
						}
						map.uniqueIdentify = "routes" + Date.now();
						var markerArray = this.getLeafletMarkersArray(defaultPosition);
						markerArray = this.rotateSimilarMarker(markerArray, this.get("ShiftAngle"));
						var routes = this.get("Routes");
						if (!this.Ext.isEmpty(group)) {
							group.clearLayers();
							group.addLayer(L.featureGroup(markerArray));
						} else {
							var featureGroup = new L.featureGroup(markerArray);
							group = featureGroup.addTo(map);
						}
						for (var j = 0, lni = routes.length; j < lni; j++) {
							var item = routes[j];
							item.isError = false;
							var getCoordinatesCallback = this.getOneRouteCoordinatesCallback(map, group);
							this.setPolylineCoordinateForRoute(item, defaultPosition, map.uniqueIdentify,
								getCoordinatesCallback, this);
						}
						this.fitBoundsMap(map, group);
						this.setHeaderCaption();
						this.set("LeafletGroup", group);
						this.set("LeafletMap", map);
						this.set("Markers", []);
						this.set("Routes", []);
						if (this.get("IsModalBox")) {
							ModalBox.updateSizeByContent();
						}
						if (this.Ext.isFunction(callback)) {
							callback.call(this);
						}
					}, this);
				},

				/**
				 * Возвращает div маркера.
				 * @param {Number} index Значение отображаемого индекса.
				 * @param {Boolean} isStartMarker Признак отображения маркера, как начало маркер начала маршрута.
				 * @param {Number} configIndex Индекс для #RoutesConfig, если -1 #RoutesConfig не используется.
				 * @return {Object} Параметры иконки маркера.
				 */
				getIndexMarkerIcon: function(index, isStartMarker, configIndex) {
					var iconUrl, routesConfig;
					isStartMarker = isStartMarker || false;
					if (configIndex >= 0) {
						routesConfig = this.get("RoutesConfig");
					}
					if (isStartMarker) {
						iconUrl = this.get("DefaultStartRouteMarkerUrl");
						if (configIndex >= 0) {
							if (routesConfig[configIndex] && routesConfig[configIndex].startMarker) {
								iconUrl = routesConfig[configIndex].startMarker;
							}
						}
					} else {
						iconUrl = this.get("DefaultMarkerUrl");
						if (configIndex >= 0) {
							if (routesConfig[configIndex] && routesConfig[configIndex].marker) {
								iconUrl = routesConfig[configIndex].marker;
							}
						}
					}
					var shadowUrl = Terrasoft.ImageUrlBuilder.getUrl(
						resources.localizableImages.BlueMarkerIconShadow);
					var innerHtml = "<div style=\"__styles\"><img src='" + shadowUrl +
						"'class='leaflet-user-icon-shadow'>";
					index = index || false;
					innerHtml += "<img src='" + iconUrl + "' class='leaflet-user-icon-marker'>";
					if (index) {
						innerHtml += "<div class='leaflet-user-icon-index'>" + index + "</div>";
					}
					innerHtml += "</div>";
					return L.divIcon({
						iconAnchor: [14, 28],
						popupAnchor: [1, -32],
						className: "leaflet-user-icon",
						html: innerHtml,
						isStartMarker: isStartMarker
					});
				},

				/**
				 * Получает массив маркеров типа L.marker.
				 * @param {Object} defaultPosition Объект с данными о текущем положении.
				 * @return {Array} Массив маркеров.
				 */
				getLeafletMarkersArray: function(defaultPosition) {
					var isFromGeoService = defaultPosition.isFromGeoService || false;
					var icon = this.getMarkerIcon();
					var markerArray = [];
					var items = this.get("Markers");
					var itemsLength = items.length;
					if (itemsLength > 1 && !isFromGeoService) {
						var isWithCoordinates = false;
						for (var j = itemsLength - 1; j >= 0; j--) {
							var oneMarker = items[j][0];
							if (!oneMarker.lat && !oneMarker.lon) {
								if (isWithCoordinates) {
									items.splice(j, 1);
								} else {
									if (j !== 0) {
										items.splice(j, 1);
									}
								}
							} else {
								isWithCoordinates = true;
							}
						}
					}
					for (var i = 0, ln = items.length; i < ln; i++) {
						var item = items[i];
						var geoObject = item[0];
						var markerConfig = {
							draggable: item.useDragMarker
						};
						var marker;
						if (item.markerIndex) {
							markerConfig.icon = this.getIndexMarkerIcon(item.markerIndex, false, item.configIndex);
						} else if (item.isStartMarker) {
							markerConfig.icon = this.getIndexMarkerIcon(false, true, item.configIndex);
						} else {
							markerConfig.icon = icon;
						}
						marker = L.marker([geoObject.lat, geoObject.lon], markerConfig);
						if (!item.isStartMarker) {
							marker.bindPopup(item.content);
						} else {
							marker._latlng = {
								lat: defaultPosition.gpsN,
								lon: defaultPosition.gpsE
							};
						}
						marker.on("dragend", this.processDragEndMarker, this);
						markerArray.push(marker);
					}
					return markerArray;
				},

				/**
				 * Получает текущие координаты и выполняет callback функцию.
				 * @param {Object} mapDataItem Текущий елемент для карты.
				 * @param {Function} callback Функция обратного вызова.
				 * @param {Object} context Контекст выполнения функции обратного вызова.
				 */
				getCurrentPosition: function(mapDataItem, callback, context) {
					var coordinates = this.get("Coordinates");
					var gpsN = coordinates.gpsN || 0;
					var gpsE = coordinates.gpsE || 0;
					callback.apply(context, [{gpsN: gpsN, gpsE: gpsE, isFromGeoService: coordinates.isFromGeoService}]);
				},

				/**
				 * Обновляет данные текущего положения.
				 */
				updateCurrentPosition: function() {
					this.setCurrentPositionFromSysSetting();
					var options = {
						enableHighAccuracy: true,
						maximumAge: 0
					};
					var me = this;
					navigator.geolocation.getCurrentPosition(
						function(position) {
							me.onSuccessGetLocation(position);
						},
						function() {},
						options
					);
				},

				/**
				 * Перерисовывает карту с применением обновленных данных текущих координат.
				 * @param {Number} gpsN Долгота.
				 * @param {Number} gpsE Широта.
				 */
				reRenderMapWithCurrentLocation: function(gpsN, gpsE) {
					this.renderMap(null, [gpsN, gpsE]);
					var mapData = this.sandbox.publish("GetMapsConfig", null, [this.sandbox.id]);
					this.setLocation(mapData);
				},

				/**
				 * Получение координат текущего положения из системной настройки.
				 */
				setCurrentPositionFromSysSetting: function() {
					this.Terrasoft.SysSettings.querySysSettingsItem("EmployeeCityDef",
						function(employeeCityDef) {
							if (employeeCityDef) {
								var defaultCity = employeeCityDef.displayValue;
								if (defaultCity.length) {
									var address = [null, null, defaultCity, null];
									this.getGpsDataForAddresses([address], function(addresses) {
										var address = addresses[0];
										var gpsN = address.gpsN;
										var gpsE = address.gpsE;
										var coordinates = this.get("Coordinates");
										if (!coordinates.isFromGeoService) {
											coordinates.gpsN = gpsN;
											coordinates.gpsE = gpsE;
											this.set("Coordinates", coordinates);
											this.reRenderMapWithCurrentLocation(gpsN, gpsE);
										}
									}, this);
								}
							}
						}, this);
				},

				/**
				 * Обработчик успешного получения координат.
				 * @param {Object} position Объект с результатом выполнения запроса к сервису геолокации.
				 */
				onSuccessGetLocation: function(position) {
					var coords = position.coords;
					var gpsN = coords.latitude;
					var gpsE = coords.longitude;
					this.set("Coordinates", {
						gpsN: gpsN,
						gpsE: gpsE,
						isFromGeoService: true
					});
					this.reRenderMapWithCurrentLocation(gpsN, gpsE);
				}
			},

			/**
			 * Инициализация модуля.
			 * @overridden
			 */
			init: function() {
				this.mapContainerId = "maps-container-" + Terrasoft.generateGUID();
				this.registerMessages();
				var mapData = this.sandbox.publish("GetMapsConfig", null, [this.sandbox.id]);
				var viewModel = this.Ext.create("Terrasoft.BaseViewModel", this.generateViewModel());
				viewModel.set("RenderTo", mapData.renderTo);
				this.subscribeSandboxEvents.call(viewModel);
				this.setCurrentLocation(mapData, viewModel);
				viewModel.updateCurrentPosition();
			},

			/**
			 * Выполняет подписки на сообщения, которые понадобятся модулю.
			 */
			subscribeSandboxEvents: function() {
				this.sandbox.subscribe("SetMapsConfig", function(mapData) {
					this.set("Markers", []);
					if (mapData.normalizeSizeMap) {
						this.normalizeSizeMap();
					} else {
						this.setLocation(mapData);
					}
				}, this, [this.sandbox.id]);
				this.sandbox.subscribe("GetGpsData", function(config) {
					this.getGpsDataForAddresses(config.addresses, config.callback, config.context);
				}, this, [this.sandbox.id]);
			},

			/**
			 * Отображает текущее положение.
			 */
			setCurrentLocation: function(mapData, viewModel) {
				var defaultMarker = {
					isStartMarker: true,
					address: resources.localizableStrings.defaultPosition,
					useDragMarker: false,
					gpsN: null,
					gpsE: null
				};
				viewModel.getCurrentPosition(mapData, function(coords) {
					defaultMarker.gpsN = coords.gpsN;
					defaultMarker.gpsE = coords.gpsE;
					mapData.mapsData.push(defaultMarker);
					viewModel.setLocation(mapData);
				}, viewModel);
			},

			/**
			 * Расширяет конфигурацию сообщений модуля.
			 * @protected
			 */
			registerMessages: function() {
				this.sandbox.registerMessages(this.messages);
			},

			/**
			 * @inheritdoc Terrasoft.OsmMapsModule#generateView
			 * @overridden
			 */
			generateView: function() {
				var view = this.callParent(arguments);
				view.items.push({
					className: "Terrasoft.Button",
					imageConfig: resources.localizableImages.CloseMapIcon,
					style: Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					hint: resources.localizableStrings.CloseMapButtonHint,
					classes: { wrapperClass: "gki-close-map-btn"},
					click: {bindTo: "closeMap"},
					visible: true
				});
				return view;
			},

			/**
			 * @inheritdoc Terrasoft.OsmMapsModule#generateViewModel
			 * @overridden
			 */
			generateViewModel: function() {
				var viewModel = this.callParent(arguments);
				this.Ext.apply(viewModel.methods, this.methods);
				this.Ext.apply(viewModel.values, this.values);
				return viewModel;
			}
		});
		return Terrasoft.MapsModule;
	});
