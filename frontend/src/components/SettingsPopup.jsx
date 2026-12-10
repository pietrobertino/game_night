import { useState } from "react"
import { XLg } from "react-bootstrap-icons";

// fields = lista di impostazioni del gioco, presa da data/gameSettings.js
export default function SettingsPopup({ fields, onClose, onSave }) {

    const [values, setValues] = useState(fields ?? []);

    function setValue(key, value) {
        setValues(prev => prev.map(field =>
            field.key === key
                ? { ...field, value } // Crea un nuovo oggetto con il valore aggiornato
                : field               // Restituisce l'oggetto invariato
        ));
    }


    function setListValue(fieldKey, index, newValue) {
        setValues(prev => prev.map(field =>
            field.key === fieldKey
                ? {
                    ...field,
                    list: field.list.map((item, i) =>
                        i === index ? { ...item, value: newValue } : item
                    )
                }
                : field
        ));
    }


    return (
        <div className="popup" onClick={onClose}>
            <div className="popup__box popup__box--light" onClick={e => e.stopPropagation()}>
                <button type="button" className="popup__close" onClick={onClose} aria-label="Chiudi">
                    <XLg />
                </button>
                <h2 className="popup__title">Personalizzazioni</h2>

                {values.map(field => (
                    <div key={field.key} className="settings-popup__row py-2">
                        <span>{field.label}</span>

                        {field.type === "counter" && (
                            <div className="settings-popup__counter">
                                <button
                                    type="button"
                                    onClick={() => setValue(field.key, Math.max(field.min ?? 0, field.value - 1))}
                                    aria-label="Meno"
                                    disabled={field.value <= field.min}
                                >-</button>
                                <span>{field.value}</span>
                                <button
                                    type="button"
                                    onClick={() => setValue(field.key, Math.min(field.max ?? Infinity, field.value + 1))}
                                    aria-label="Più"
                                    disabled={field.value >= field.max}
                                >+</button>
                            </div>
                        )}

                        {field.type === "checkbox" && (
                            <input
                                type="checkbox"
                                className="settings-popup__check"
                                checked={Boolean(field.value)}
                                onChange={e => setValue(field.key, e.target.checked)}
                                aria-label={field.label}
                            />
                        )}

                        {field.type === "checkboxList" &&
                            (
                                <div className="d-flex flex-column gap-2">
                                    {field.list.map((item, i) => (
                                        (
                                            <div className="d-flex align-items-center justify-content-between" key={item.key}>
                                                <label htmlFor="">{item.label}</label>
                                                <input
                                                    type="checkbox"
                                                    className="settings-popup__check"
                                                    checked={Boolean(item.value)}
                                                    onChange={e => setListValue(field.key, i, e.target.checked)}
                                                    aria-label={field.label}
                                                />
                                            </div>
                                        )
                                    ))}
                                </div>
                            )
                        }
                    </div>
                ))}

                <div className="settings-popup__actions">
                    <button type="button" className="btn-pill btn-pill--red" onClick={onClose}>Annulla</button>
                    <button type="button" className="btn-pill btn-pill--green" onClick={() => onSave(values)}>Salva</button>
                </div>
            </div>
        </div>
    )
}
