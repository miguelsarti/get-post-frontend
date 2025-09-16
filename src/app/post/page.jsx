"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function PostPage() {
    const [loading, setLoading] = useState(false);
    const [addedComment, setAddedComment] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        body: "",
    });
    const [error, setError] = useState(false);

    const criarNovoComment = async () => {
        setLoading(true);
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/comments", {     
                name: form.name.trim(),
                email: form.email.trim(),
                body: form.body.trim(),
            });
            setAddedComment([response.data, ...addedComment]);
            setForm({ name: "", email: "", body: "" });
        } catch (error) {
                        setError(true);
            console.error("❌ Erro ao criar comentários:", error);
        } finally {
            setLoading(false);
        }
    };

    /*

// Se form = { name: "João", email: "joao@email.com", body: "" }

setForm({ ...form, [name]: value });

// É o mesmo que escrever: 
setForm({
    name: "João", // <- copiado de ...form
    email: "joao@email.com", // <- copiado de ...form
    body: "", // <- copiado de ...form
    [name] value // <- novo valor (sobrescreve se já existir)
});
    */

    const atualizarForm = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
};


    return (
        <div>
            <h1>Criar Comentários</h1>

            <div>
                <input
                    type="text"
                    name="name"
                    placeholder="Nome"
                    value={form.name}
                    onChange={atualizarForm}
                    required
                />
                <br />
                <input
                    type="text"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={atualizarForm}
                />
                <br />
                    <textarea
                    name="body"
                    placeholder="Comentário do Cabloco"
                    value={form.body}
                    onChange={atualizarForm}
                    rows={4}
                />
                <br />
                <button onClick={criarNovoComment} disabled={!form.name.trim() || loading}>
                    {loading ? "Carregando..." : "Criar Comentário"}
                    </button>
            </div>

            {error && <p>Erro ao criar comentário. Tente novamente.</p>}

            <h2>Comentários Adicionados</h2>
            <ul>
                {addedComment.map((comment) => {
                    <li
                        key={comment.id}>
                        <hr />
                        <p>{comment.name}</p>
                        <p>({comment.email})</p>
                        <p>{comment.body}</p>   
                    </li>
                })}
            </ul>
        </div>
    );
}