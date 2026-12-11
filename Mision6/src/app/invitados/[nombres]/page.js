export default async function InviNames({ params }) {
    

    const {nombres} = await params;
    return <h1>Bienvenida a la base, {nombres} 🛰️</h1>;
}