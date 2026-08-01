using System;
using System.Collections.Generic;
using Terrasoft.Common;
using Terrasoft.Configuration.FDLC.Core.Interfaces;
using Terrasoft.Core;
using Terrasoft.Core.DB;
using Terrasoft.Core.Entities;

namespace Terrasoft.Configuration.FDLC.Core
{
    /// <summary>
    /// Implements IFDLCEntityConnector interface
    /// </summary>
    public class FDLCEntityConnector : IFDLCEntityConnector
    {
        private const int _schemaQueryRowsCount = 15000;

        private EntitySchemaQueryOptions _entitySchemaQueryOptions { get; set; }

        public UserConnection _userConnection { get; set; }

        public FDLCEntityConnector(UserConnection userConnection)
        {
            _userConnection = userConnection;
            InitEntitySchemaQueryOptions();
        }

        #region Public Methods

        public Entity FetchSpecifiedEntity(
            string entitySchemaName,
            string fetchFieldName,
            object fetchFieldValue)
        {
            var entity = CreateEntityInstance(entitySchemaName);

            if (entity.FetchFromDB(fetchFieldName, fetchFieldValue))
                return entity;

            return null;
        }

        public EntityCollection GetSpecifiedEntityCollection(
            string entitySchemaName,
            List<string> entitySchemaColumns = null)
        {
            var resultCollection = new EntityCollection(_userConnection, entitySchemaName);

            var esq = new EntitySchemaQuery(_userConnection.EntitySchemaManager, entitySchemaName);

            esq.AddAllSchemaColumns();

            if (entitySchemaColumns != null ||
                entitySchemaColumns?.Count > 0)
                entitySchemaColumns.ForEach(entitySchemaColumn => esq.AddColumn(entitySchemaColumn));

            var areAllProcessed = false;

            while (!areAllProcessed)
            {
                var collection = esq.GetEntityCollection(_userConnection, _entitySchemaQueryOptions);

                resultCollection.AddRange(collection);

                if (collection.Count < _schemaQueryRowsCount)
                    areAllProcessed = true;
                else
                    _entitySchemaQueryOptions.RowsOffset += _schemaQueryRowsCount;
            }

            return resultCollection;
        }

        public EntityCollection GetSpecifiedEntityCollection(
            string entitySchemaName,
            Dictionary<FilterComparisonType, Dictionary<string, object>> filters,
            List<string> entitySchemaColumns = null)
        {
            var resultCollection = new EntityCollection(_userConnection, entitySchemaName);

            var esq = new EntitySchemaQuery(_userConnection.EntitySchemaManager, entitySchemaName);

            esq.AddAllSchemaColumns();

            if (entitySchemaColumns != null ||
                entitySchemaColumns?.Count > 0)
                entitySchemaColumns.ForEach(entitySchemaColumn => esq.AddColumn(entitySchemaColumn));

            var areAllProcessed = false;

            if (filters != null &&
                filters?.Count > 0)
            {
                filters?.ForEach(filter =>
                {
                    filter.Value?.Keys?.ForEach(column =>
                        esq.Filters.Add(GetEntitySchemaQueryFilterItem(esq, filter.Key, column, filter.Value[column])));
                });
            }

            while (!areAllProcessed)
            {
                var collection = esq.GetEntityCollection(_userConnection, _entitySchemaQueryOptions);

                resultCollection.AddRange(collection);

                if (collection.Count < _schemaQueryRowsCount)
                    areAllProcessed = true;
                else
                    _entitySchemaQueryOptions.RowsOffset += _schemaQueryRowsCount;
            }

            return resultCollection;
        }

        public bool UpdateAndSaveEntity(
            string entitySchemaName,
            string fetchColumnName,
            object fetchColumnValue,
            Dictionary<string, object> columnValues)
        {
            var entity = CreateEntityInstance(entitySchemaName);

            try
            {
                if (entity.FetchFromDB(fetchColumnName, fetchColumnValue))
                {
                    columnValues?.Keys?.ForEach(column =>
                        entity.SetColumnValue(column, columnValues[column]));

                    return entity.Save();
                }

                return false;
            }
            catch (Exception ex)
            {
                return false;
            }
        }

        public bool CreateAndSaveEntity(
            string entitySchemaName,
            Dictionary<string, object> columnValues,
            bool duplicateCheck = false)
        {
            var entity = CreateEntityInstance(entitySchemaName);

            entity.SetDefColumnValues();

            try
            {
                if (duplicateCheck && HasDuplicates(entitySchemaName, columnValues))
                    return false;

                columnValues.Keys.ForEach(column =>
                {
                    if (columnValues[column].GetType() == typeof(Guid))
                        entity.SetColumnValue(column + "Id", columnValues[column]);
                    else
                        entity.SetColumnValue(column, columnValues[column]);
                });

                return entity.Save();
            }
            catch (Exception ex)
            {
                return false;
            }
        }

        public Guid CreateAndSaveEntityGuidResult(
            string entitySchemaName,
            Dictionary<string, object> columnValues,
            bool duplicateCheck = false)
        {
            var entity = CreateEntityInstance(entitySchemaName);

            entity.SetDefColumnValues();

            try
            {
                if (duplicateCheck && HasDuplicates(entitySchemaName, columnValues))
                    return Guid.Empty;

                columnValues.Keys.ForEach(column =>
                {
                    if (columnValues[column].GetType() == typeof(Guid))
                        entity.SetColumnValue(column + "Id", columnValues[column]);
                    else
                        entity.SetColumnValue(column, columnValues[column]);
                });

                if (entity.Save())
                    return entity.PrimaryColumnValue;

                return Guid.Empty;
            }
            catch (Exception ex)
            {
                return Guid.Empty;
            }
        }

        #endregion

        #region Private Methods

        private bool HasDuplicates(
            string entitySchemaName,
            Dictionary<string, object> columnValues)
        {
            return GetSpecifiedEntityCollection(
                entitySchemaName,
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    { FilterComparisonType.Equal, columnValues }
                })
                ?.Count != 0;
        }

        /// <summary>
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <returns>Specified entity</returns>
        private Entity CreateEntityInstance(string entitySchemaName)
        {
            return _userConnection
                .EntitySchemaManager
                .GetInstanceByName(entitySchemaName)
                .CreateEntity(_userConnection);
        }

        /// <summary>
        /// Configure filter for specified columns in specified ESQ by specified filter type.
        /// </summary>
        /// <param name="esq"></param>
        /// <param name="filterComparisonType"></param>
        /// <param name="filterFieldName"></param>
        /// <param name="filterFieldValue"></param>
        /// <returns>Return filter</returns>
        private IEntitySchemaQueryFilterItem GetEntitySchemaQueryFilterItem(
            EntitySchemaQuery esq,
            FilterComparisonType filterComparisonType,
            string filterFieldName,
            object filterFieldValue = null)
        {
            IEntitySchemaQueryFilterItem result = null;
            switch (0)
            {
                case 0 when filterComparisonType == FilterComparisonType.Equal ||
                    filterComparisonType == FilterComparisonType.NotEqual ||
                    filterComparisonType == FilterComparisonType.Contain ||
                    filterComparisonType == FilterComparisonType.NotContain:
                    result = esq.CreateFilterWithParameters(
                        filterComparisonType,
                        filterFieldName,
                        filterFieldValue);
                    break;
                case 0 when filterComparisonType == FilterComparisonType.IsNull ||
                    filterComparisonType == FilterComparisonType.IsNotNull ||
                    filterComparisonType == FilterComparisonType.Exists ||
                    filterComparisonType == FilterComparisonType.NotExists:
                    result = esq.CreateFilterWithParameters(
                        filterComparisonType,
                        filterFieldName);
                    break;
            }

            return result;
        }

        /// <summary>
        /// Init entity schema query options for entity communication processes.
        /// </summary>
        private void InitEntitySchemaQueryOptions()
        {
            _entitySchemaQueryOptions = new EntitySchemaQueryOptions()
            {
                PageableRowCount = _schemaQueryRowsCount,
                RowsOffset = 0,
                PageableDirection = PageableSelectDirection.Next,
                PageableConditionValues = new Dictionary<string, object>()
            };
        }

        #endregion
    }
}