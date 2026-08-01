using System;
using System.Collections.Generic;
using Terrasoft.Common;
using Terrasoft.Core;
using Terrasoft.Core.Entities;

namespace Terrasoft.Configuration.FDLC.Core.Interfaces
{
    /// <summary>
    /// Entity connector interface for communication with DB entities by ESQ
    /// </summary>
    public interface IFDLCEntityConnector
    {
        UserConnection _userConnection { get; set; }

        /// <summary>
        /// Fetch specified entity
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <param name="fetchFieldName"></param>
        /// <param name="fetchFieldValue"></param>
        /// <returns>Entity if found, else null</returns>
        Entity FetchSpecifiedEntity(
            string entitySchemaName, 
            string fetchFieldName, 
            object fetchFieldValue);

        /// <summary>
        /// Get entity collection for specified entity.
        /// If columns are not specified, returns all schema columns.
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <param name="entitySchemaColumns"></param>
        /// <returns>Return collection of specified entity with specified column values</returns>
        EntityCollection GetSpecifiedEntityCollection(
            string entitySchemaName,
            List<string> entitySchemaColumns = null);

        /// <summary>
        /// Get entity collection for specified entity.
        /// If columns are not specified, returns all schema columns.
        /// Overload method for adding filters that will be executed in AND filter collection type.
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <param name="filters"></param>
        /// <param name="entitySchemaColumns"></param>
        /// <returns>Return filtered collection of specified entity with specified column values</returns>
        EntityCollection GetSpecifiedEntityCollection(
            string entitySchemaName,
            Dictionary<FilterComparisonType, Dictionary<string, object>> filters,
            List<string> entitySchemaColumns = null);

        /// <summary>
        /// Update existing record for specified entity.
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <param name="fetchColumnName"></param>
        /// <param name="fetchColumnValue"></param>
        /// <param name="columnValues"></param>
        /// <returns>Return true if no errors and record is found, else return false</returns>
        bool UpdateAndSaveEntity(
            string entitySchemaName,
            string fetchColumnName,
            object fetchColumnValue,
            Dictionary<string, object> columnValues);

        /// <summary>
        /// Configure and save new record for specified entity.
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <param name="columnValues"></param>
        /// <returns>Return true if no errors, else return false</returns>
        bool CreateAndSaveEntity(
            string entitySchemaName,
            Dictionary<string, object> columnValues,
            bool duplicateCheck = false);

        /// <summary>
        /// Configure and save new record for specified entity.
        /// </summary>
        /// <param name="entitySchemaName"></param>
        /// <param name="columnValues"></param>
        /// <returns>Return id if no errors, else return empty guid</returns>
        Guid CreateAndSaveEntityGuidResult(
            string entitySchemaName,
            Dictionary<string, object> columnValues,
            bool duplicateCheck = false);
    }
}