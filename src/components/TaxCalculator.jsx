import { useState } from "react";
import { CalculateTax } from "../services/taxService";

function TaxCalculator () {
    const [grossSalary, setGrossSalary] = useState(0);
    const [isMarried, setIsMarried] = useState(false);
    const [numberOfChildren, setNumberOfChildren] = useState(0);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [country, setCountry] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            setError(null);
            const response = await CalculateTax({
                AnnualGrossSalary: grossSalary,
                IsMarried: isMarried,
                NumberOfChildren: numberOfChildren,
                Country: country,
            })
            setResult(response);
        }
        catch (err) {
            setError(err);
        }
    }
    
    return (
        <div>
            <h2>Calculateur d'impôt</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Choisir le pays :</label>
                    <select 
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}>
                        <option value="">--Sélectionner un pays--</option>
                        <option value="AL">Allemagne</option>
                        <option value="ES">Espagne</option>
                        <option value="FR">France</option>
                        <option value="LX">Luxembourg</option>
                        <option value="PB">Pays-Bas</option>
                        <option value="PT">Portugal</option>
                        <option value="SD">Suède</option>
                    </select>
                    <br/>
                    <label>Salaire brut annuel:</label>
                    <input 
                        type="number"
                        value={grossSalary}
                        onChange={(e) => setGrossSalary(Number(e.target.value))}
                        required
                    />
                    <br/>
                    <label>Marrié(e) : </label>
                    <input
                        type="checkbox"
                        checked={isMarried}
                        onChange={(e) => setIsMarried(e.target.checked)}
                    />
                    <br/>
                    <label>Nombre d'enfants : </label>
                    <input
                        type="number"
                        value={numberOfChildren}
                        onChange={(e) => setNumberOfChildren(Number(e.target.value))}
                        required
                    />
                    <br/>
                    <br/>
                    <button type="submit">Calculer</button>
                </div>
                 <div>
                {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
                </div>
                <div>
                    {result && (
                        <div>
                        <h3>Impôt calculé :</h3>
                        <p>Pourcentage d'impôt : {result.taxPercentage}%</p>
                        <p>Salaire net annuel : {result.annualNetSalary}</p>
                        <p>Salaire net mensuel : {result.monthlyNetSalary}</p>
                        </div>
                    )}
                </div>
            </form>
        </div>
    );
}

export default TaxCalculator;