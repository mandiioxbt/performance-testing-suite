# Performance Testing Suite

API load testing suite with k6-style scripts, ramp-up phases, and HTML reports.

## Features
- Scriptable test scenarios
- Ramp-up / steady-state / ramp-down
- Real-time metrics (p50, p95, p99, QPS)
- HTML report with charts

## Example
```javascript
import { test } from 'perf-test';
test('API Load Test', {
  target: 'https://api.example.com',
  vus: 100, duration: '5m'
});
```

## License: MIT
