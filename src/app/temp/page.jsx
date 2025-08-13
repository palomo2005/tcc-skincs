import Link  from "next/link"

export default function Temp() {
    return(
        <div className="container">
            <h1>Acesso as rotas</h1>
            <Link href={'/sobre'}>Sobre</Link>
            <Link href={'/contato'}>Contato</Link>
        </div>
    );
}