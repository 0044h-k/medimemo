import { useEffect, useState } from 'react'

const DOSES = [
    { key: 'takenMorning', label: '朝' },
    { key: 'takenNoon', label: '昼' },
    { key: 'takenEvening', label: '夕' },
    { key: 'takenBedtime', label: '寝る前' },
]

const EMPTY_RECORD = {
    id: null,
    takenMorning: false,
    takenNoon: false,
    takenEvening: false,
    takenBedtime: false,
    memo: '',
}

const today = () => {
    const d = new Date()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${d.getFullYear()}-${month}-${day}`
}

function TopPage({ onLogout }) {
    const [date, setDate] = useState(today())
    const [record, setRecord] = useState(EMPTY_RECORD)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        if (!date) return
        const load = async () => {
            try {
                const res = await fetch(`/api/records?date=${date}`)
                if (!res.ok) throw new Error()
                const data = await res.json()
                setRecord({ ...data, memo: data.memo ?? '' })
                setError('')
            } catch {
                setError('記録を取得できませんでした')
            }
        }
        load()
    }, [date])

    const handleDateChange = (e) => {
        setDate(e.target.value)
        setMessage('')
    }

    const toggle = (key) => {
        setRecord({ ...record, [key]: !record[key] })
    }

    const handleSave = async () => {
        try {
            const res = await fetch('/api/records', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    recordDate: date,
                    takenMorning: record.takenMorning,
                    takenNoon: record.takenNoon,
                    takenEvening: record.takenEvening,
                    takenBedtime: record.takenBedtime,
                    memo: record.memo,
                }),
            })
            if (!res.ok) throw new Error()
            const data = await res.json()
            setRecord({ ...data, memo: data.memo ?? '' })
            setMessage('保存しました')
            setError('')
        } catch {
            setMessage('')
            setError('保存に失敗しました')
        }
    }

    const handleDelete = async () => {
        if (!window.confirm('この日の記録を削除しますか？')) return
        try {
            const res = await fetch(`/api/records/${record.id}`, { method: 'DELETE' })
            if (!res.ok) throw new Error()
            setRecord(EMPTY_RECORD)
            setMessage('削除しました')
            setError('')
        } catch {
            setMessage('')
            setError('削除に失敗しました')
        }
    }

    return (
        <main className="app">
            <div className="header">
                <h1>内服チェック</h1>
                <button type="button" className="logout" onClick={onLogout}>
                    ログアウト
                </button>
            </div>

            <label className="field">
                <span className="label">日付</span>
                <input type="date" value={date} onChange={handleDateChange} />
            </label>

            <span className="label">内服状況</span>
            <div className="doses">
                {DOSES.map(({ key, label }) => (
                    <button
                        key={key}
                        type="button"
                        className={record[key] ? 'dose active' : 'dose'}
                        onClick={() => toggle(key)}
                    >
                        {record[key] ? '✓ ' : ''}
                        {label}
                    </button>
                ))}
            </div>

            <label className="field">
                <span className="label">メモ</span>
                <textarea
                    rows="3"
                    maxLength={255}
                    value={record.memo}
                    onChange={(e) => setRecord({ ...record, memo: e.target.value })}
                />
            </label>

            {message && <p className="message">{message}</p>}
            {error && <p className="error">{error}</p>}

            <div className="actions">
                <button type="button" onClick={handleSave}>
                    保存
                </button>
                {record.id !== null && (
                    <button type="button" className="delete" onClick={handleDelete}>
                        削除
                    </button>
                )}
            </div>
        </main>
    )
}

export default TopPage