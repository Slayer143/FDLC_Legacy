 namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Linq;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Account")]
    public class AccountEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaving(object sender, EntityBeforeEventArgs e)
        {
            base.OnSaving(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            FillSpecifiedColumn(
                ref entity, 
                userConnection, 
                "CityId",
                entity.GetTypedColumnValue<string>("ZIPTown"),
                "City");

            FillSpecifiedColumn(
                ref entity,
                userConnection,
                "RegionId",
                entity.GetTypedColumnValue<string>("Canton"),
                "Region");

            FillSpecifiedColumn(
                ref entity,
                userConnection,
                "Municipality",
                entity.GetTypedColumnValue<string>("Seat"));

            FillSpecifiedColumn(
                ref entity,
                userConnection,
                "MunicipalityNo",
                entity.GetTypedColumnValue<string>("MunicipalityNo"));

            FillSpecifiedColumn(
                ref entity,
                userConnection,
                "CountryId",
                entity.GetTypedColumnValue<string>("Country"),
                "Country");
        }

        private void FillSpecifiedColumn(ref Entity account, UserConnection userConnection, string column, string columnValue, string columnEntityName = "")
        {
            if (columnEntityName.Length == 0)
                account.SetColumnValue(column, columnValue);
            else if (columnEntityName.Length > 0 &&
                columnValue.Length > 0)
                account.SetColumnValue(column, GetEntityColumnValue(userConnection, columnValue, columnEntityName));
        }

        private Guid GetEntityColumnValue(UserConnection userConnection, string columnValue, string columnEntityName)
        {
            var esq = new EntitySchemaQuery(userConnection.EntitySchemaManager, columnEntityName);
            esq.AddAllSchemaColumns();

            esq.Filters.Add(esq.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Name",
                columnValue));

            var entity = esq.GetEntityCollection(userConnection).FirstOrDefault();
            if (entity != null)
                return entity.PrimaryColumnValue;

            entity = userConnection.EntitySchemaManager.GetInstanceByName(columnEntityName).CreateEntity(userConnection);
            entity.SetDefColumnValues();
            entity.SetColumnValue("Name", columnValue);
            entity.Save();

            return entity.PrimaryColumnValue;
        }
    }
}