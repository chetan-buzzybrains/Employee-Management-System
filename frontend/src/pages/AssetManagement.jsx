
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AssetManagement.css";

const API_URL = "http://localhost:5000/api/assets";

function AssetManagement() {
    const navigate = useNavigate();

    const [assetName, setAssetName] = useState("");
    const [assets, setAssets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all saved assets when the page opens
    useEffect(() => {
        const fetchAssets = async () => {
            try {
                const response = await fetch(API_URL, {
                    method: "GET",
                    credentials: "include"
                });

                // Session missing, invalid or expired
                if (response.status === 401) {
                    navigate("/login", { replace: true });
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to fetch assets");
                }

                setAssets(data.assets);

            } catch (err) {
                setError(err.message || "Something went wrong");
            } finally {
                setIsLoading(false);
            }
        };

        fetchAssets();
    }, [navigate]);

    // Add a new asset
    const handleSubmit = async (e) => {
        e.preventDefault();

        const trimmedName = assetName.trim();

        if (!trimmedName) {
            setError("Please enter an asset name");
            return;
        }

        setError("");
        setSuccess("");
        setIsSaving(true);

        try {
            const response = await fetch(`${API_URL}/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    name: trimmedName
                })
            });

            if (response.status === 401) {
                navigate("/login", { replace: true });
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add asset");
            }

            // Immediately show the database-confirmed new asset
            setAssets((previousAssets) => [
                data.asset,
                ...previousAssets
            ]);

            setAssetName("");
            setSuccess("Asset added successfully!");

        } catch (err) {
            setError(err.message || "Something went wrong");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="asset-page">

            <div className="asset-header">
                <div>
                    <h1>Asset Management</h1>
                    <p>Add and manage company assets</p>
                </div>

                <button
                    type="button"
                    className="asset-back-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>
            </div>

            {/* Add Asset Form */}
            <div className="asset-form-card">
                <h2>Add New Asset</h2>

                <form onSubmit={handleSubmit}>
                    <div className="asset-input-group">
                        <label htmlFor="assetName">
                            Asset Name *
                        </label>

                        <input
                            id="assetName"
                            type="text"
                            placeholder="Enter asset name"
                            value={assetName}
                            onChange={(e) => setAssetName(e.target.value)}
                            disabled={isSaving}
                        />
                    </div>

                    {error && (
                        <p className="asset-error">{error}</p>
                    )}

                    {success && (
                        <p className="asset-success">{success}</p>
                    )}

                    <button
                        type="submit"
                        className="asset-save-btn"
                        disabled={isSaving}
                    >
                        {isSaving ? "Saving..." : "Save Asset"}
                    </button>
                </form>
            </div>

            {/* Already Added Assets */}
            <div className="asset-list-card">
                <div className="asset-list-header">
                    <h2>Already Added Assets</h2>

                    <span className="asset-count">
                        Total: {assets.length}
                    </span>
                </div>

                {isLoading ? (
                    <p className="asset-empty-message">
                        Loading assets...
                    </p>
                ) : assets.length === 0 ? (
                    <p className="asset-empty-message">
                        No assets added yet.
                    </p>
                ) : (
                    <div className="asset-list">
                        {assets.map((asset) => (
                            <div
                                className="asset-list-item"
                                key={asset.id}
                            >
                                <div className="asset-item-icon">
                                    {asset.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="asset-item-details">
                                    <h3>{asset.name}</h3>
                                    <p>
                                        Added on{" "}
                                        {new Date(
                                            asset.createdAt
                                        ).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default AssetManagement;
