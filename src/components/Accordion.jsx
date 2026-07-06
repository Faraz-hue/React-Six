
// Single Selection Accordion
// Multiple Selection Accordion
import data from '../data'
import { useState } from 'react';
export default function Accordion() {
    const [selected, setSelected] = useState(null)
    const [enableMultiSelection, setEnableMultiSelection] = useState(false)
    const [multiple, setMultiple] = useState([])

    function handleMultiSelection(getCurrrentId) {
        let cpyMultiple = [...multiple];
        const findIndexofCurrentId = cpyMultiple.indexOf(getCurrrentId)

        if (findIndexofCurrentId === -1)
            cpyMultiple.push(getCurrrentId)
        else
            cpyMultiple.splice(findIndexofCurrentId, 1)
        setMultiple(cpyMultiple)
    }

    function handleSingleSelection(getCurrrentId) {
        setSelected(getCurrrentId === selected ? null : getCurrrentId)
    }
    // console.log(selected, multiple)
    return (
        <div className='Wrapper'>
            <button className='btn'
                onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
                {
                    enableMultiSelection
                        ? "Disable Multi Selection"
                        : "Enable Multi Selection"
                }
            </button>
            <div className="accordion">
                {
                    data && data.length > 0 ?
                        data.map(
                            dataItem => <div key={dataItem.id} className='item'>
                                <div
                                    onClick={
                                        () =>
                                            enableMultiSelection
                                                ? handleMultiSelection(dataItem.id)
                                                : handleSingleSelection(dataItem.id)
                                    }
                                    className="title">
                                    <h3>{dataItem.question}</h3>
                                    <span>+</span>
                                </div>
                                {
                                    enableMultiSelection
                                        ? multiple.indexOf(dataItem.id) !== -1 &&
                                        (
                                            <div className="content">{dataItem.answer}</div>
                                        ) : selected === dataItem.id && (
                                            <div className="content">{dataItem.answer}</div>
                                        )
                                }
                            </div>
                        ) : <div>No data found !</div>
                }
            </div>
        </div>
    )
}