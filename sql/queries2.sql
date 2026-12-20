-- Tables: devices
-- device_id	device_name
-- 101	iPhone
-- 102	MacBook
-- 103	iPad
-- 104	Apple Watch
--
--
-- Table: test_results
-- test_id	device_id	status
-- 1	101	Pass
-- 2	102	Fail
-- 3	101	Fail
-- 4	102	Fail
-- 5	101	Pass
-- 6	103	Pass
--
--Write a SQL query that returns the total number of tests for each device, including devices with no tests.
SELECT d.device_name,
    COUNT(t.test_id) total_tests
from devices d
    left join test_results t on d.device_id = t.device_id
group by d.device_id,
    device_name
order by total_tests desc;
--- COUNT(*) counts all rows.
-- COUNT(column) counts only non - NULL values.
--
--Using the same tables, write a query that returns:
-- - Device name
-- - Total tests
-- - Failed tests
-- - Failure rate as a percentage, rounded to two decimal places
-- Exclude devices with no tests, but include devices with zero failures. Sort by failure rate descending.
--
--
with tests as (
    select t.device_id,
        count(t.test_id) as total_tests,
        sum(
            case
                when t.status = 'Fail' then 1
                else 0
            end
        ) as failed_tests
    from test_results t
    group by t.device_id
)
select d.device_name,
    t.total_tests,
    t.failed_tests,
    -- this one is right for Oracle - ROUND((t.failed_tests / t.total_tests) * 100, 2) as failure_rate_percent 
    ROUND(t.failed_tests * 100.0 / t.total_tests, 2)
from devices d
    join tests t on d.device_id = t.device_id -- GROUP BY d.device_id,
    -- d.device_name
order by failure_rate_percent desc;
--
--
--
SELECT d.device_name,
count(t.test_id) as total_tests,
sum(
    case
        when t.status = 'Fail' then 1
        else 0
    end
) as failed_tests,
Round(
    sum(
        case
            when t.status = 'Fail' then 1
            else 0
        end
    ) * 100 / count(t.test_id),
    2
) as failure_rate_percent
from devices d
    join test_results t on d.device_id = t.device_id
group by d.device_id,
    d.device_name
ORDER BY failure_rate_percent desc --
--
SELECT t.test_id,
    d.device_name,
    t.status,
    count(t.test_id) over (PARTITION BY d.device_id, d.device_name) as total_tests
from devices d
    join test_results t on d.device_id = t.device_id
ORDER BY t.test_id asc;
--
--Using the same tables, return only the latest test for each device. Assume a higher test_id means a more recent test.
--
-- with tests as ( 
-- select t.device_id,
--     rank(t.test_id) test_rank,
--     t.test_id,
--     t.status
-- from test_results t
-- )
-- select d.device_name,
--     max(t.test_rank) test_rank,
--     t.test_id,
--     t.status
-- from devices d
--     join tests t on d.device_id = t.device_id
-- group by d.device_id
-- order by t.test_id desc
with tests as (
    select t.device_id,
        row_number() over (
            partition by t.device_id
            order by t.test_id desc
        ) row_number,
        t.status,
        t.test_id
    from test_results t
)
select d.device_id,
    d.device_name,
    t.test_id,
    t.status
from devices d
    join tests t on d.device_id = t.device_id
where row_number = 1
order by t.test_id;
--
--
-- ROW_NUMBER() OVER (ORDER BY score DESC)
-- RANK() OVER (ORDER BY score DESC)
-- DENSE_RANK() OVER (ORDER BY score DESC)
---
--
-- Arrange these SQL clauses in their logical execution order, not the order in which we write them.
-- FROM / JOIN
-- WHERE
-- GROUP BY
-- HAVING
-- SELECT
-- ORDER BY
-- Let's say the dashboard shows a sudden increase in test failure rates from 5% to 40% overnight.
-- Your manager asks you to investigate.
-- How would you determine whether this is a genuine increase in test failures or a problem with the data pipeline or dashboard calculations?
--
--
-- First, I would independently calculate the failure rate using SQL to verify the dashboard results. 
-- Then, I would investigate the data pipeline for duplicate records, missing records, incorrect transformations, and timestamp discrepancies. 
-- I would compare the stored records against the original test logs. 
-- If the failures are genuine, I would investigate whether they are concentrated around a particular device, software version, or recent deployment.