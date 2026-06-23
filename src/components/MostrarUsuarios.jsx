import { useState, useEffect } from 'react'

export default function MostrarUsuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const API_URL =
            import.meta.env.VITE_API_URL ||
            'https://jsonplaceholder.typicode.com/users'

        fetch(API_URL)
            .then((response) => response.json())
            .then((data) => setUsuarios(data))
            .catch((err) => setError(err.message))
            .then(() => setLoading(false))
    }, [])

    return loading ? (
        <p>Cargando usuarios...</p>
    ) : error ? (
        <p>Error al cargar usuarioos: {error}</p>
    ) : (
        <div className="table-responsive">
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name || u.nombre || '-'}</td>
                            <td>{u.email || '-'}</td>
                            <td>{u.phone || u.telefono || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}