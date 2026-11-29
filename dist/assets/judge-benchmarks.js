const numberFormat = new Intl.NumberFormat('ko-KR');
const timeFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 3 });
const seconds = (milliseconds) => milliseconds > 0 && milliseconds < 1
  ? '0.001초 미만'
  : `${timeFormat.format(milliseconds / 1000)}초`;
const memory = (kibibytes) => `${(kibibytes / 1024).toFixed(2)} MiB`;

function whenOpen(panel, filename, setup) {
  const message = panel.querySelector('[data-benchmark-message]');
  let loading;
  async function load() {
    if (!panel.open || loading || panel.dataset.ready) return;
    loading = true;
    message.hidden = false;
    message.textContent = '측정 자료를 불러오는 중입니다.';
    try {
      const response = await fetch(`/guides/${filename}.json`);
      if (!response.ok) throw new Error('Benchmark unavailable');
      setup(panel, await response.json());
      panel.dataset.ready = 'true';
      message.hidden = true;
    } catch {
      message.textContent = '측정 자료를 불러오지 못했습니다. 항목을 닫았다가 다시 열어 주세요.';
    } finally {
      loading = false;
    }
  }
  panel.addEventListener('toggle', load);
  load();
}

function setupTime(panel, benchmark) {
  const form = panel.querySelector('form');
  const measurement = panel.querySelector('[data-time-measurement]');
  const evidence = panel.querySelector('[data-time-evidence]');
  const { language, profile, complexity, size, factor, time } = form.elements;
  language.replaceChildren(...benchmark.languages.map((item) => new Option(item.label, item.id)));
  profile.replaceChildren(...benchmark.profiles.map((item) => new Option(item.label, item.id)));
  language.value = 'cpp17';
  profile.value = 'pointer';
  const complexities = {
    linear: (n) => n,
    nlogn: (n) => n * Math.ceil(Math.log2(n)),
    quadratic: (n) => n * n,
    pairs: (n) => n * (n - 1) / 2,
    cubic: (n) => n * n * n,
  };
  function render() {
    const record = benchmark.cases.find((entry) => entry.language === language.value && entry.profile === profile.value);
    const work = benchmark.profiles.find((entry) => entry.id === profile.value);
    const search = profile.value === 'search';
    panel.querySelector('[data-benchmark-complexity]').hidden = search;
    panel.querySelector('[data-benchmark-label]').textContent = search ? '총 탐색 호출 수' : '최대 입력 N';
    measurement.textContent = `${work.description} ${numberFormat.format(record.iterations)}회 기준 CPU 평균 ${seconds(record.runtimeMs.mean)}, 범위 ${seconds(record.runtimeMs.min)}~${seconds(record.runtimeMs.max)} (${record.sampleCount}회 측정, ${benchmark.displayDate})`;
    const n = size.valueAsNumber;
    if (!size.validity.valid || !Number.isSafeInteger(n)) {
      time.value = '입력 크기는 1~10억 사이의 정수로 입력해 주세요.';
    } else {
      const count = complexities[search ? 'linear' : complexity.value](n);
      const budget = count / record.iterations * record.serialMaxMs * Number(factor.value);
      time.value = `${numberFormat.format(count)}회 예상 · 여유를 포함한 시간 예산 ${seconds(budget)}`;
    }
    evidence.querySelector('[data-time-code]').textContent = record.source;
    evidence.querySelector('[data-time-input]').textContent = record.input;
    evidence.querySelector('[data-time-output]').textContent = record.output;
  }
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', render);
  render();
  form.hidden = false;
  measurement.hidden = false;
  evidence.hidden = false;
}

function setupMemory(panel, benchmark) {
  const select = panel.querySelector('select');
  const body = panel.querySelector('tbody');
  function render() {
    const cases = benchmark.cases.filter((record) => record.group === 'measurement' && record.elements === Number(select.value));
    body.replaceChildren(...cases.map((record) => {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = record.label;
      row.append(label);
      row.insertCell().textContent = memory(record.memoryKiB.mean);
      row.insertCell().textContent = `${memory(record.memoryKiB.min)}~${memory(record.memoryKiB.max)}`;
      return row;
    }));
  }
  select.addEventListener('input', render);
  render();
  select.closest('label').hidden = false;
  body.closest('.public-table').hidden = false;
}

const timeBenchmark = document.querySelector('[data-time-benchmark]');
if (timeBenchmark) whenOpen(timeBenchmark, 'judge-solo-benchmark-2026-10-22', setupTime);
const memoryBenchmark = document.querySelector('[data-memory-benchmark]');
if (memoryBenchmark) whenOpen(memoryBenchmark, 'judge-memory-benchmark-2026-09-26', setupMemory);
