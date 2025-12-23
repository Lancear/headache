import { createResource, type Component } from "solid-js";

async function fetchHello() {
  const res = await fetch("/api/hello");
  const body = await res.json();
  return body.message as string;
}

const App: Component = () => {
  const [hello] = createResource(fetchHello);

  return (
    <>
      <p class="text-4xl text-green-700 text-center py-20">Hello tailwind!</p>
      <p class="text-4xl text-green-700 text-center py-20">{hello()}</p>
    </>
  );
};

export default App;
