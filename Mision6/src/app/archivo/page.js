

export default async function Espera() {

    await new Promise((r) => setTimeout(r, 2000));
  return (
        <p>Hola</p>
  );
}
