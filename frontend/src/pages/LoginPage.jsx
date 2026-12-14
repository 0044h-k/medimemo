import { useState } from 'react'

function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!username || !password) {
            setError('ユーザー名とパスワードを入力してください')
            return
        }
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({ username, password }),
            })
            if (res.ok) {
                await onLogin()
            } else {
                setError('ユーザー名またはパスワードが違います')
            }
        } catch {
            setError('通信に失敗しました')
        }
    }

    return (
        <main className="app">
            <h1>内服チェック</h1>
            <form onSubmit={handleSubmit}>
                <label className="field">
                    <span className="label">ユーザー名</span>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </label>
                <label className="field">
                    <span className="label">パスワード</span>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
                {error && <p className="error">{error}</p>}
                <button type="submit" className="login-button">
                    ログイン
                </button>
            </form>
        </main>
    )
}

export default LoginPage