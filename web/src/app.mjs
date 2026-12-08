import { createDemoRunner } from "./demo-contract.mjs";
import { demos, getDemo } from "./demo-registry.mjs";
import { bookEditions, editionPdfPath, readingEdition } from "./book-editions.mjs";

const app = document.querySelector("#app");
const main = document.querySelector("#main-content");
const skipLink = document.querySelector(".skip-link");
const routeLinks = [...document.querySelectorAll("[data-route]")];

let activeRunner = null;
let renderGeneration = 0;

function node(tag, options = {}, children = []) {
  const element = document.createElement(tag);
  if (options.className) element.className = options.className;
  if (options.text !== undefined) element.textContent = options.text;
  if (options.id) element.id = options.id;
  if (options.attributes) {
    for (const [name, value] of Object.entries(options.attributes)) {
      element.setAttribute(name, String(value));
    }
  }
  if (options.dataset) {
    for (const [name, value] of Object.entries(options.dataset)) {
      element.dataset[name] = String(value);
    }
  }
  element.append(...children.filter(Boolean));
  return element;
}

function text(value) {
  return document.createTextNode(value);
}

function link(label, href, className = "") {
  return node("a", { className, text: label, attributes: { href } });
}

function pageIntro(title, description) {
  return node("header", { className: "page-intro" }, [
    node("h1", { text: title }),
    description ? node("p", { className: "lede", text: description }) : null,
  ]);
}

function parseRoute(hash) {
  const edition = readingEdition(hash === "#main-content" ? "#read" : hash);
  if (edition) return { name: "read", edition };
  if (hash === "#demos") return { name: "demos" };
  if (hash === "#about") return { name: "about" };
  if (hash.startsWith("#demo=")) {
    try {
      const id = decodeURIComponent(hash.slice("#demo=".length));
      return id ? { name: "demo", id } : { name: "not-found" };
    } catch {
      return { name: "not-found" };
    }
  }
  return { name: "not-found" };
}

function setActiveNavigation(route) {
  const active = route.name === "demo" ? "demos" : route.name;
  for (const routeLink of routeLinks) {
    if (routeLink.dataset.route === active) routeLink.setAttribute("aria-current", "page");
    else routeLink.removeAttribute("aria-current");
  }
}

async function disposeActiveRunner() {
  const runner = activeRunner;
  activeRunner = null;
  if (!runner) return;
  try {
    await runner.dispose();
  } catch (error) {
    console.warn("The previous demo did not dispose cleanly.", error);
  }
}

function show(view) {
  app.replaceChildren(view);
}

function renderRead(edition) {
  const pdfPath = editionPdfPath(edition);
  const editionSelector = node("nav", {
    className: "edition-selector",
    attributes: { "aria-label": "Book edition" },
  }, bookEditions.map((choice) => {
    const editionLink = link(choice.title, `#read=${choice.id}`, "button secondary");
    if (choice.id === edition.id) editionLink.setAttribute("aria-current", "page");
    return editionLink;
  }));
  const pdfLink = link("Open PDF", pdfPath, "button primary reader-open");
  pdfLink.target = "_blank";
  pdfLink.rel = "noopener";
  pdfLink.setAttribute("aria-label", `Open PDF for the ${edition.title.toLowerCase()} (new tab)`);

  const fallback = node("div", { className: "pdf-fallback" }, [
    node("p", { text: "Open the PDF to read this edition." }),
    link(`Open the ${edition.title.toLowerCase()} PDF`, pdfPath),
  ]);
  const object = node("object", {
    className: "pdf-object",
    attributes: {
      data: `${pdfPath}#view=FitH`,
      type: "application/pdf",
      "aria-label": `Adversarial Cooperation: ${edition.title} PDF`,
    },
  }, [fallback]);

  return node("section", { className: "page read-page" }, [
    node("div", { className: "reader-heading" }, [
      pageIntro(edition.title, edition.description),
      node("div", { className: "reader-controls" }, [editionSelector, pdfLink]),
    ]),
    node("div", { className: "pdf-shell" }, [object]),
  ]);
}

function demoCard(demo) {
  return node("article", { className: "demo-card" }, [
    node("h2", { text: demo.title }),
    node("p", { text: demo.summary }),
    link("Open demonstration", `#demo=${encodeURIComponent(demo.id)}`, "card-link"),
  ]);
}

function renderDemos() {
  const gallery = node("div", { className: "demo-grid" }, demos.map(demoCard));
  if (demos.length === 0) {
    gallery.append(node("p", {
      className: "empty-message",
      text: "No browser demonstration has passed the publication checks yet.",
    }));
  }
  return node("section", { className: "page" }, [
    pageIntro(
      "Demonstrations",
      "Run a chapter’s C companion in your browser and inspect its results.",
    ),
    gallery,
  ]);
}

function resultView(result, example) {
  const metrics = node("dl", { className: "result-metrics" }, result.metrics.map((metric) => (
    node("div", { className: "metric" }, [
      node("dt", { text: metric.label }),
      node("dd", { text: metric.value }),
    ])
  )));

  const parts = [
    node("header", { className: "result-heading" }, [
      node("p", { className: "eyebrow", text: example.title }),
      node("h2", { text: result.title }),
      node("p", { text: result.summary }),
    ]),
    metrics,
  ];
  if (result.steps.length > 0) {
    parts.push(node("section", { className: "result-steps" }, [
      node("h3", { text: "Execution details" }),
      node("ol", {}, result.steps.map((step) => node("li", {}, [
        node("strong", { text: step.label }),
        text(` — ${step.detail}`),
      ]))),
    ]));
  }
  parts.push(node("section", { className: "result-scope" }, [
    node("h3", { text: "What this run establishes" }),
    node("p", { text: result.scope }),
  ]));
  return node("article", {
    className: "demo-result",
    dataset: { tone: result.tone, verdict: result.verdict },
  }, parts);
}

function errorView(message) {
  return node("div", { className: "runtime-error", attributes: { role: "alert" } }, [
    node("strong", { text: "The demonstration could not run." }),
    node("p", { text: message }),
  ]);
}

function exampleChoice(example, checked) {
  const input = node("input", {
    attributes: {
      type: "radio",
      name: "example",
      value: example.id,
    },
  });
  input.checked = checked;
  return node("label", { className: "example-choice" }, [
    input,
    node("span", { className: "example-copy" }, [
      node("strong", { text: example.title }),
      node("span", { text: example.description }),
      node("small", { text: example.expected }),
    ]),
  ]);
}

function renderDemoDetail(demo, generation) {
  const runtimeLabel = node("span", { text: "Loading demonstration…" });
  const runtimeStatus = node("div", {
    className: "runtime-status",
    attributes: { role: "status" },
    dataset: { state: "loading" },
  }, [node("span", { className: "status-dot", attributes: { "aria-hidden": "true" } }), runtimeLabel]);
  const submit = node("button", {
    className: "button primary",
    text: "Run example",
    attributes: { type: "submit", disabled: "" },
  });
  const retry = node("button", {
    className: "button secondary",
    text: "Restart demonstration",
    attributes: { type: "button", hidden: "" },
  });
  const fieldset = node("fieldset", { className: "example-list" }, [
    node("legend", { text: "Choose an example" }),
    ...demo.examples.map((example, index) => exampleChoice(example, index === 0)),
  ]);
  const form = node("form", { className: "demo-form" }, [
    fieldset,
    node("div", { className: "demo-actions" }, [submit, retry]),
    runtimeStatus,
  ]);
  const output = node("section", {
    className: "demo-output",
    attributes: { "aria-label": "Demo result", tabindex: "-1" },
  });

  const view = node("section", { className: "page demo-detail" }, [
    link("← All demonstrations", "#demos", "back-link"),
    pageIntro(demo.title, demo.summary),
    node("aside", { className: "educational-warning", attributes: { role: "note" } }, [
      node("strong", { text: "What this demo checks" }),
      node("p", { text: demo.warning }),
    ]),
    node("div", { className: "demo-workbench" }, [form, output]),
  ]);

  function isCurrent(runner) {
    return generation === renderGeneration && activeRunner === runner;
  }

  function status(state, label) {
    runtimeStatus.dataset.state = state;
    runtimeLabel.textContent = label;
  }

  function placeholder(message) {
    output.replaceChildren(node("p", { className: "demo-placeholder", text: message }));
  }

  function showFailure(label, error) {
    status("error", label);
    submit.hidden = true;
    retry.hidden = false;
    output.replaceChildren(errorView(error instanceof Error ? error.message : String(error)));
  }

  async function startRunner(restoreFocus = false) {
    retry.hidden = true;
    submit.hidden = false;
    submit.disabled = true;
    status("loading", "Loading demonstration…");
    placeholder("Run the selected example to see its result.");

    await disposeActiveRunner();
    if (generation !== renderGeneration) return;

    let runner = null;
    try {
      runner = createDemoRunner(demo);
      activeRunner = runner;
      await runner.ready;
      if (!isCurrent(runner)) return;
      status("ready", "Ready to run");
      submit.disabled = false;
      if (restoreFocus && document.activeElement === document.body) submit.focus();
    } catch (error) {
      if (isCurrent(runner)) showFailure("Demonstration unavailable", error);
    }
  }

  retry.addEventListener("click", () => void startRunner(true));
  void startRunner();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const runner = activeRunner;
    if (!runner || !isCurrent(runner) || submit.disabled) return;
    const exampleId = new FormData(form).get("example");
    const example = demo.examples.find(({ id }) => id === exampleId);
    if (!example) return;

    fieldset.disabled = true;
    submit.disabled = true;
    submit.textContent = "Running…";
    status("running", `Running ${example.title}…`);
    placeholder(`Checking ${example.title}…`);
    try {
      const result = await runner.run(example.id);
      if (!isCurrent(runner)) return;
      output.replaceChildren(resultView(result, example));
      status("ready", `Result: ${result.title}`);
    } catch (error) {
      if (!isCurrent(runner)) return;
      showFailure("Run failed", error);
    } finally {
      if (isCurrent(runner)) {
        fieldset.disabled = false;
        submit.disabled = submit.hidden;
        submit.textContent = "Run example";
        if (document.activeElement === document.body || form.contains(document.activeElement)) {
          output.focus();
        }
      }
    }
  });

  return view;
}

function renderAbout() {
  const principles = node("div", { className: "about-grid" }, [
    node("article", { className: "about-card" }, [
      node("h2", { text: "The two editions" }),
      node("p", { text: "The short book introduces the ideas. Chapter links lead to the models, arguments, and open questions in the research companion. Both PDFs are built from LaTeX." }),
    ]),
    node("article", { className: "about-card" }, [
      node("h2", { text: "The C companions" }),
      node("p", { text: "The examples run the book’s C implementations compiled to WebAssembly. Their results describe what happened for the selected example under its stated model." }),
    ]),
    node("article", { className: "about-card" }, [
      node("h2", { text: "The research questions" }),
      node("p", { text: "The book asks how parties can cooperate while protecting legitimate secrets and limiting the trust they place in one another." }),
    ]),
  ]);
  return node("section", { className: "page about-page" }, [
    pageIntro("About the project"),
    principles,
  ]);
}

function renderNotFound() {
  return node("section", { className: "page not-found" }, [
    node("h1", { text: "Page not found" }),
    node("div", { className: "button-row" }, [
      link("Read the book", "#read", "button primary"),
      link("See demonstrations", "#demos", "button secondary"),
    ]),
  ]);
}

function focusMain() {
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

async function renderRoute(moveFocus = false) {
  const generation = ++renderGeneration;
  await disposeActiveRunner();
  if (generation !== renderGeneration) return;

  const route = parseRoute(location.hash);
  setActiveNavigation(route);
  if (route.name === "read") show(renderRead(route.edition));
  else if (route.name === "demos") show(renderDemos());
  else if (route.name === "about") show(renderAbout());
  else if (route.name === "demo") {
    const demo = getDemo(route.id);
    show(demo ? renderDemoDetail(demo, generation) : renderNotFound());
  } else show(renderNotFound());

  if (location.hash === "" || location.hash === "#") history.replaceState(null, "", "#read");
  if (moveFocus) focusMain();
}

skipLink.addEventListener("click", (event) => {
  event.preventDefault();
  focusMain();
});
window.addEventListener("hashchange", () => void renderRoute(true));
window.addEventListener("pagehide", () => {
  renderGeneration += 1;
  void disposeActiveRunner();
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) void renderRoute();
});

void renderRoute();
