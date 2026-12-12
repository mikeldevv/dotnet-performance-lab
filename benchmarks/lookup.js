import http from 'k6/http';
import { check } from 'k6';
import exec from 'k6/execution';
const variant = __ENV.VARIANT || 'baseline';
if (!['baseline', 'indexed'].includes(variant)) throw new Error('Unknown variant');
const base = __ENV.BASE_URL || 'http://localhost:5082';
export const options = {
  scenarios: {
    warmup: { executor: 'constant-vus', vus: 10, duration: '10s', gracefulStop: '0s' },
    measure: { executor: 'constant-vus', vus: 10, duration: '30s', startTime: '10s', gracefulStop: '5s' },
  },
  thresholds: { 'checks{scenario:measure}': ['rate==1'], 'http_req_failed{scenario:measure}': ['rate==0'], 'http_req_duration{scenario:measure}': ['p(99)>=0'] },
  summaryTrendStats: ['avg','med','p(95)','p(99)','max'],
};
export default function () {
  const id = 1 + ((exec.vu.idInTest * 7919 + exec.scenario.iterationInTest * 104729) % 100000);
  const response = http.get(base + '/' + variant + '/' + id);
  check(response, { 'correct record': r => { try { return r.status === 200 && r.json('id') === id; } catch (_) { return false; } } });
}
