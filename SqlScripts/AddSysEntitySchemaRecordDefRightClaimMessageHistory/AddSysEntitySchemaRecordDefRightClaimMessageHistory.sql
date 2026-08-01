DO $$
BEGIN
	PERFORM "tsp_AddSysEntityRecordDefaultRight"('ClaimMessageHistory', 'All portal users', 'All portal users', 1, 1, 1);
	PERFORM "tsp_AddSysEntityRecordDefaultRight"('ClaimMessageHistory', 'All employees', 'All employees', 1, 1, 1);
	PERFORM "tsp_AddSysEntityRecordDefaultRight"('ClaimMessageHistory', 'All portal users', 'All employees', 1, 1, 1);
	PERFORM "tsp_AddSysEntityRecordDefaultRight"('ClaimMessageHistory', 'All employees', 'All portal users', 1, 1, 1);
END;
$$
LANGUAGE plpgsql;