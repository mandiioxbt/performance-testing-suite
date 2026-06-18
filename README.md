# Performance Testing Suite

API load testing suite with k6-style scripts.

## Features
- Scriptable test scenarios
- Ramp-up/steady-state/ramp-down phases
- Real-time metrics and percentiles
- HTML report generation

## Example
```javascript
import { test, http } from 'perf-test';
test('API Load Test', {
  target: 'https://api.example.com',
  vus: 100, duration: '5m'
});
```

## License
MIT
