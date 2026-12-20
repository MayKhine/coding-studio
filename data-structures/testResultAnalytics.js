/*
CHALLENGE: Test Results Analytics
Difficulty: Medium

Given an array of automated test results,
generate a summary for each device.

REQUIREMENTS:
- Group test results by device.
- Calculate totalTests for each device.
- Calculate failedTests for each device.
- Calculate failureRate as a percentage.
- Round failureRate to two decimal places.
- Sort by failureRate in descending order.
- If rates are equal, sort by device name ascending.
- Return [] for empty input.
- Do not modify the original data.

Assume all records are valid and statuses
are either "Pass" or "Fail".
*/

const summarizeTestResults = (results) => {
  if (results.length == 0) return [];

  let vistedTests = {};

  for (let i = 0; i < results.length; i++) {
    const curDevice = results[i].device;
    const isFailed = results[i].status == "Fail" ? true : false;
    if (vistedTests[curDevice]) {
      vistedTests[curDevice].totalTests++;
      //   if (results[i].status == "Fail") vistedTests[curDevice].failed++;
      if (isFailed) {
        vistedTests[curDevice].failedTests++;
      }
    } else {
      vistedTests[curDevice] = {
        totalTests: 1,
        failedTests: isFailed ? 1 : 0,
      };
    }
  }

  const visitedArr = Object.entries(vistedTests);
  for (let i = 0; i < visitedArr.length; i++) {
    // console.log("what is here: ", visitedArr[i]);
    // visitedArr[i] = {
    //   device: visitedArr[i][0],
    // };
    const device = visitedArr[i][0];
    const failedTests = visitedArr[i][1].failedTests;
    const totalTests = visitedArr[i][1].totalTests;
    const failureRate = Number(((failedTests / totalTests) * 100).toFixed(2));
    // console.log("Updated: ", device, failedTests, totalTests, failureRate);
    visitedArr[i] = {
      device,
      totalTests,
      failedTests,
      failureRate,
    };
  }
  //   console.log(visitedArr);
  visitedArr.sort((a, b) => {
    if (a.failureRate == b.failureRate) {
      return a.device.localeCompare(b.device);
    } else {
      return b.failureRate - a.failureRate;
    }
  });
  //   console.log("after Sort: ", visitedArr);
  return visitedArr;
};

// TEST CASES
const results = [
  { testId: 1, device: "iPhone", status: "Pass" },
  { testId: 2, device: "MacBook", status: "Fail" },
  { testId: 3, device: "iPhone", status: "Fail" },
  { testId: 4, device: "MacBook", status: "Fail" },
  { testId: 5, device: "iPhone", status: "Pass" },
  { testId: 6, device: "iPad", status: "Pass" },
];

console.log(summarizeTestResults(results));

/*
EXPECTED OUTPUT:
[
  {
    device: "MacBook",
    totalTests: 2,
    failedTests: 2,
    failureRate: 100
  },
  {
    device: "iPhone",
    totalTests: 3,
    failedTests: 1,
    failureRate: 33.33
  },
  {
    device: "iPad",
    totalTests: 1,
    failedTests: 0,
    failureRate: 0
  }
]
*/

console.log(summarizeTestResults([]));
// Expected: []

console.log(
  summarizeTestResults([
    { testId: 1, device: "iPhone", status: "Fail" },
    { testId: 2, device: "iPad", status: "Fail" },
  ]),
);
// Expected: iPad first, then iPhone.
// Both have failureRate of 100.
/*
ANALYSIS:

Approach:
Group test results by device using an object.
Maintain total and failed test counts.
Convert grouped data into an array of summaries.
Calculate and round each device's failure rate.
Sort by failure rate descending and device name ascending.

Data structure:
Hash map (object) and array of objects.

Time complexity: O(n + k log k)
n = total test results
k = unique devices
Assumes typical hash lookup and sorting performance.

Space complexity: O(k)
Store one summary per unique device.

Worst-case complexity:
Time: O(n log n)
Space: O(n)

Key takeaway:
Aggregate data before sorting to reduce
the amount of data that needs to be processed.
*/
