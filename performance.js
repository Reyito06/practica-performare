import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '30s',

  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.05'],
    checks: ['rate>0.95'],
  },
};

export default function () {

  const respuesta = http.get(
    'https://jsonplaceholder.typicode.com/posts'
  );

  check(respuesta, {
    'Estado HTTP 200': (r) => r.status === 200,

    'Respuesta JSON': (r) =>
      r.headers['Content-Type'].includes('application/json'),

    'Tiempo menor de 2 segundos': (r) =>
      r.timings.duration < 2000,

    'La API contiene publicaciones': (r) =>
      r.json().length > 0,
  });

  sleep(1);
}