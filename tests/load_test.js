const scenarios = {
    constant: { executor: "constant-arrival-rate", rate: 1000, duration: "5m", preAllocatedVUs: 100 },
    ramping: { executor: "ramping-arrival-rate", startRate: 100, stages: [
        { target: 500, duration: "2m" }, { target: 1000, duration: "2m" }, { target: 100, duration: "1m" }
    ]}
};
const thresholds = { http_req_duration: ["p(95)<200", "p(99)<500"], http_req_failed: ["rate<0.01"] };
export { scenarios, thresholds };
