"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

// https://jsonplaceholder.typicode.com/
// https://jsonplaceholder.typicode.com/comments

export default function Get() {
    const [loading, setLoading] = useState(false);
    const [comments, setComments] = useState([]);
    const [error, setError] = useState(false);

    const router = useRouter();

    const buscarComments = async () => {
        setLoading(true);

        try {       
            const response = await axios.get("https://jsonplaceholder.typicode.com/comments");
            setComments(response.data);
        } catch (error) {
            setError(true);
            console.error("❌ Erro ao buscar comentários:", error);
        } finally {
            setLoading(false);
        }
    };

    const navegarParaComentario = (commentId) => {
        router.push(`/get/${commentId}`);
    };

    useEffect(() => {
        buscarComments();
    }, []);

    return (
        <div>
            <h1>Lista de Comentários</h1>
            <h2>Comentários ({comments.length})</h2>
            {loading ? (
                "Carregando..."
            ) : (
                <ul>
                    {comments.map((comment) => (
                        <li
                                key={comment.id}
                                onClick={() => navegarParaComentario(comment.id)}>
                                <hr />
                                <p>ID: {comment.id}
                                </p>
                                <p>Post ID: {comment.postId}
                                </p>
                                <p>Nome: {comment.name}
                                </p>
                                <p>Email: {comment.email}
                                </p>
                                <p>Comentário: {comment.body}
                                </p>   
                            </li>
                    ))}
                </ul>
            )}
            {error && <p>❌ Ocorreu um erro ao buscar os comentários</p>}
        </div>
    );
}   