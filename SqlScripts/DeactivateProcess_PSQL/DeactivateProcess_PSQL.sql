--MkpAddMarketplaceNotification--
DO $$
BEGIN
if (select count(*) from "SysProcessDisabled" where "SysSchemaId" = (
		select "Id" from "SysSchema"
		where "Name" = 'MkpAddMarketplaceNotification')) = 0 then
	insert into "SysProcessDisabled" ("SysSchemaId")
	values ((select "Id" from "SysSchema"
		where "Name" = 'MkpAddMarketplaceNotification'));
end if;
END $$;

--MkpMarketplaceCreatioWebService--
DO $$
BEGIN
if (select count(*) from "SysProcessDisabled" where "SysSchemaId" = (
		select "Id" from "SysSchema"
		where "Name" = 'MkpMarketplaceCreatioWebService')) = 0 then
	insert into "SysProcessDisabled" ("SysSchemaId")
	values ((select "Id" from "SysSchema"
		where "Name" = 'MkpMarketplaceCreatioWebService'));
end if;
END $$;