--MkpServiceUpdatedApp--
DO $$
	declare schemaId uuid := (
			select "Id" from "SysSchema"
			where "Name" = 'MkpServiceUpdatedApp'
		);
	begin
		delete from "SysLocalizableValue"
		where "SysSchemaId" = schemaId;
		delete from "SysPackageResourceChecksum"
		where "SysSchemaId" = schemaId;
		delete from "SysSchema"
		where "Id" = schemaId;
END $$;