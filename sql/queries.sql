/*
 * CHALLENGE 01: Test Results Summary
 * Difficulty: Easy
 *
 * TASK:
 * Write a SQL query that returns the total number of
 * tests and the number of failed tests for each device.
 *
 * TABLE: test_results
 *
 * test_id | device  | status
 * --------|---------|-------
 * 1       | iPhone  | Pass
 * 2       | MacBook | Fail
 * 3       | iPhone  | Fail
 * 4       | MacBook | Fail
 * 5       | iPhone  | Pass
 * 6       | iPad    | Pass
 *
 * REQUIREMENTS:
 * 1. Return one row per device.
 * 2. Count total tests per device.
 * 3. Count failed tests per device.
 * 4. Include devices with zero failed tests.
 * 5. Output order does not matter.
 *
 * EXPECTED OUTPUT:
 *
 * device  | total_tests | failed_tests
 * --------|-------------|-------------
 * iPhone  | 3           | 1
 * MacBook | 2           | 2
 * iPad    | 1           | 0
 */
SELECT device,
    count(*) total_tests,
    SUM(
        CASE
            WHEN status = 'Fail' then 1
            ELSE 0
        END
    ) failed_tests
FROM test_results
GROUP BY device;
/*
 * ANALYSIS:
 *
 * Approach:
 * Group test results by device.
 * Use COUNT(*) to count all tests.
 * Convert failed tests to 1 and other tests to 0.
 * Use SUM() to calculate total failures per device.
 *
 * SQL concepts used:
 * GROUP BY, COUNT, SUM, CASE WHEN,
 * conditional aggregation.
 *
 * Edge cases:
 * Devices with no failures return 0.
 * Devices with all failures return total_tests.
 *
 * Lessons learned:
 * CASE evaluates individual rows.
 * Aggregate functions summarize groups.
 * COUNT(status) does not count a specific status.
 */
--  ----------------------------------------------------------------------------------------------------------------------------
/*
 * CHALLENGE 02: Device Test Coverage
 * Difficulty: Easy-Medium
 *
 * TASK:
 * Write a SQL query that returns every device name
 * and its total number of automated tests, including
 * devices that have not been tested yet.
 *
 * TABLE 1: devices
 *
 * device_id | device_name
 * ----------|------------
 * 101       | iPhone
 * 102       | MacBook
 * 103       | iPad
 * 104       | Apple Watch
 *
 * TABLE 2: test_results
 *
 * test_id | device_id | status
 * --------|-----------|-------
 * 1       | 101       | Pass
 * 2       | 102       | Fail
 * 3       | 101       | Fail
 * 4       | 102       | Fail
 * 5       | 101       | Pass
 * 6       | 103       | Pass
 *
 * REQUIREMENTS:
 * 1. Return one row per device.
 * 2. Include devices without test results.
 * 3. Return 0 for devices without tests.
 * 4. Sort by total_tests in descending order.
 *
 * EXPECTED OUTPUT:
 *
 * device_name | total_tests
 * ------------|------------
 * iPhone      | 3
 * MacBook     | 2
 * iPad        | 1
 * Apple Watch | 0
 */
-- YOUR SOLUTION:
select d.device_name,
    sum(t.test_id) total_tests
from device d
    left JOIN test_results t on d.device_id = t.device_id
group by d.device_name
ORDER BY sum(t.*) DESC;
-- LEFT JOIN produces one row for Apple Watch, but its t.test_id is NULL.
--  ----------------------------------------------------------------------------------------------------------------------------
/*
 * CHALLENGE 03: Devices with Multiple Failures
 * Difficulty: Medium
 *
 * TASK:
 * Write a SQL query that identifies devices
 * with at least two failed tests.
 *
 * TABLES: devices, test_results
 * Reuse sample data from Challenge 02.
 *
 * REQUIREMENTS:
 * 1. Return device_name and failed_tests.
 * 2. Only include devices with at least 2 failures.
 * 3. Sort by failed_tests in descending order.
 *
 * EXPECTED OUTPUT:
 *
 * device_name | failed_tests
 * ------------|-------------
 * MacBook     | 2
 */
-- YOUR SOLUTION:
select d.device_name,
    count(t.status) as failed_tests
from devices d
    join test_results t on d.device_id = t.device_id
where t.status = 'Fail'
group by d.device_id,
    d.device_name
having count(t.status) >= 2
order by count(t.status) desc;
-- ------------------------------------------------------------------------------------------------------------------------
/*
 * CHALLENGE 04: Device Failure Rate
 * Difficulty: Medium
 *
 * TASK:
 * Write a SQL query that calculates the failure
 * rate as a percentage for each tested device.
 *
 * TABLES: devices, test_results
 * Reuse sample data from Challenge 02.
 *
 * REQUIREMENTS:
 * 1. Return device_name, total_tests,
 *    failed_tests, and failure_rate.
 * 2. Exclude devices without tests.
 * 3. Round failure_rate to 2 decimal places.
 * 4. Sort by failure_rate in descending order.
 *
 * EXPECTED OUTPUT:
 *
 * device_name | total_tests | failed_tests | failure_rate
 * ------------|-------------|--------------|-------------
 * MacBook     | 2           | 2            | 100.00
 * iPhone      | 3           | 1            | 33.33
 * iPad        | 1           | 0            | 0.00
 */
-- YOUR SOLUTION:
SELECT d.device_name,
    count(t.test_id) as total_tests,
    sum(
        case
            when t.status = 'Fail' then 1
            else 0
        end
    ) as failed_tests,
    round(
        100.0 * (
            sum(
                case
                    when t.status = 'Fail' then 1
                    else 0
                end
            ) / count(t.test_id)
        ),
        2
    ) as failure_rate
from devices d
    join test_results t on d.device_id = t.device_id
group by d.device_id,
    d.device_name
order by failure_rate;
-- 
select d.device_name,
    count(t.test_id) as total_tests,
    COALESCE(ft.failed_count, 0) as failed_tests,
    ROUND(
        100.00 * COALESCE(ft.failed_count, 0) / COUNT(t.test_id),
        2
    ) as failure_rate
from devices d
    join test_results t on d.device_id = t.device_id
    left join (
        SELECT device_id,
            count(status) failed_count
        from test_results
        where status = 'Fail'
        group by device_id
    ) ft on d.device_id = ft.device_id
group by d.device_id,
    d.device_name,
    ft.failed_count
order by failure_rate desc;
---
WITH test_summary AS (
    SELECT t.device_id,
        COUNT(t.test_id) AS total_tests,
        SUM(
            CASE
                WHEN t.status = 'Fail' THEN 1
                ELSE 0
            END
        ) AS failed_tests_count
    FROM test_results t
    GROUP BY t.device_id
)
SELECT d.device_name,
    ts.total_tests,
    ts.failed_tests_count AS failed_tests,
    ROUND(
        100.0 * ts.failed_tests_count / ts.total_tests,
        2
    ) AS failure_rate
FROM devices d
    JOIN test_summary ts ON d.device_id = ts.device_id
ORDER BY failure_rate DESC;
-- ------------------------------------------------------------------------------------------------------------------------
-- ------------------------------------------------------------------------------------------------------------------------
-- ------------------
-- window functions 
------------------------------------------------------------------------------------------------------
/*
 * CHALLENGE 06: Test Results with Device Totals
 * Difficulty: Medium
 *
 * TASK:
 * Display every individual test result along with
 * the total number of tests and failed tests
 * for its corresponding device.
 *
 * TABLE: test_results
 * Reuse sample data from Challenge 02.
 *
 * REQUIREMENTS:
 * 1. Preserve every individual test record.
 * 2. Use window functions.
 * 3. Do not use GROUP BY or subqueries.
 * 4. Sort by test_id in ascending order.
 *
 * EXPECTED OUTPUT:
 *
 * test_id | device_id | status | total_tests | failed_tests
 * --------|-----------|--------|-------------|-------------
 * 1       | 101       | Pass   | 3           | 1
 * 2       | 102       | Fail   | 2           | 2
 * 3       | 101       | Fail   | 3           | 1
 * 4       | 102       | Fail   | 2           | 2
 * 5       | 101       | Pass   | 3           | 1
 * 6       | 103       | Pass   | 1           | 0
 */
-- YOUR SOLUTION:
select test_id,
    device_id,
    status,
    count(test_id) over (PARTITION BY device_id) as total_tests,
    sum(
        case
            when status = 'Fail' then 1
            else 0
        end
    ) over (PARTITION BY device_id) as failed_tests
from test_results
order by test_id;
-- ------------------------------------------------------------------------------------------------------------------------
-- ------------------------------------------------------------------------------------------------------------------------
/*
 * CHALLENGE 07: Latest Test per Device
 * Difficulty: Medium
 *
 * TASK:
 * Retrieve the most recent test result for each
 * device that has been tested.
 *
 * TABLES: devices, test_results
 * Reuse sample data from Challenge 02.
 *
 * ASSUMPTION:
 * A higher test_id represents a more recent test.
 *
 * REQUIREMENTS:
 * 1. Return device_name, test_id, and status.
 * 2. Return only the latest test for each device.
 * 3. Use ROW_NUMBER().
 * 4. Use a CTE.
 * 5. Sort by device_name in ascending order.
 *
 * EXPECTED OUTPUT:
 *
 * device_name | test_id | status
 * ------------|---------|-------
 * iPad        | 6       | Pass
 * iPhone      | 5       | Pass
 * MacBook     | 4       | Fail
 */
with t as (
    select device_id,
        ROW_NUMBER() over (
            PARTITION BY device_id
            ORDER BY test_id desc
        ) row_num,
        status,
        test_id
    from test_results
)
select d.device_name,
    t.test_id,
    t.status
from t
    left join devices d On t.device_id = d.device_id
where row_num = 1
ORDER BY d.device_name;
-- SQL evaluates the WHERE clause before window functions. 
-- Therefore, we need a CTE or subquery to calculate the row numbers first, then filter them in the outer query.
-- ------------------------------------------------------------------------------------------------------------------------
-- ------------------------------------------------------------------------------------------------------------------------
/*
 * CHALLENGE 08: Rank Devices by Failure Count
 * Difficulty: Medium
 *
 * TASK:
 * Rank all devices based on their number of
 * failed tests, from highest to lowest.
 *
 * TABLES: devices, test_results
 * Reuse sample data from Challenge 02.
 *
 * REQUIREMENTS:
 * 1. Return device_name, failed_tests, failure_rank.
 * 2. Include devices without tests.
 * 3. Devices with equal failure counts share a rank.
 * 4. Do not skip rank numbers after ties.
 * 5. Use a CTE and a ranking window function.
 * 6. Sort by failure_rank, then device_name.
 *
 * EXPECTED OUTPUT:
 *
 * device_name | failed_tests | failure_rank
 * ------------|--------------|-------------
 * MacBook     | 2            | 1
 * iPhone      | 1            | 2
 * Apple Watch | 0            | 3
 * iPad        | 0            | 3
 */
with failed_tests as (
    select d.device_id,
        d.device_name,
        SUM(
            CASE
                WHEN t.status = 'Fail' THEN 1
                ELSE 0
            END
        ) AS failed_count
    from devices d
        LEFT JOIN test_results t on d.device_id = t.device_id
    GROUP BY d.device_id,
        d.device_name
)
select device_name,
    failed_count as failed_tests,
    DENSE_RANK() OVER (
        ORDER BY failed_count DESC
    ) AS failure_rank
from failed_tests
order by failure_rank,
    device_name;
/*
 * ANALYSIS:
 *
 * Approach:
 * Use a LEFT JOIN to preserve all devices.
 * Calculate failed tests using conditional aggregation.
 * Store the aggregated results in a CTE.
 * Use DENSE_RANK() to rank devices by failure count.
 *
 * SQL concepts used:
 * LEFT JOIN, GROUP BY, CASE WHEN, SUM,
 * CTE, DENSE_RANK(), ORDER BY.
 *
 * Edge cases:
 * Devices without tests return zero failures.
 * Devices with equal failure counts share a rank.
 *
 * Lessons learned:
 * DENSE_RANK() does not skip ranks after ties.
 * PARTITION BY is unnecessary for global ranking.
 * Window functions preserve individual result rows.
 */