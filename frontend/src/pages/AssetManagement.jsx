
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

    // CHANGED: Search and filter state
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("newest");

    // Fetch all saved assets when the page opens
    useEffect(() => {
        const fetchAssets = async () => {
            try {
                const response = await fetch(API_URL, {
                    method: "GET",
                    credentials: "include"
                });

                if (response.status === 401) {
                    navigate("/login", { replace: true });
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to fetch assets");
                }

                setAssets(data.assets || []);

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

            setAssets((previousAssets) => [
                data.asset,
                ...previousAssets
            ]);

            setAssetName("");
            setSearchTerm(""); // CHANGED: Clear search after adding
            setSortOrder("newest"); // CHANGED
            setSuccess("Asset added successfully!");

        } catch (err) {
            setError(err.message || "Something went wrong");
        } finally {
            setIsSaving(false);
        }
    };

    // CHANGED: Search and sort assets
    const filteredAssets = assets
        .filter((asset) =>
            asset.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
        )
        .sort((a, b) => {
            if (sortOrder === "oldest") {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (sortOrder === "name") {
                return a.name.localeCompare(b.name);
            }

            return new Date(b.createdAt) - new Date(a.createdAt);
        });

    return (
        <div className="asset-page">

            <div className="asset-header">
                <div>
                    <h1>Asset Management</h1>
                    <p>Add and manage company assets</p>
                </div>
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
                            onChange={(e) => {
                                setAssetName(e.target.value);
                                setError("");
                                setSuccess("");
                            }}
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

            {/* CHANGED: Asset list with search and sorting */}
            <div className="asset-list-card">

                <div className="asset-list-header">
                    <div>
                        <h2>Already Added Assets</h2>
                        <p className="asset-list-subtitle">
                            Search and organize your company assets
                        </p>
                    </div>

                    <span className="asset-count">
                        Total: {assets.length}
                    </span>
                </div>

                {/* CHANGED: Search and sort controls */}
                <div className="asset-toolbar">

                    <div className="asset-search">
                        <span className="asset-search-icon">⌕</span>

                        <input
                            type="text"
                            placeholder="Search assets by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <select
                        className="asset-sort"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        aria-label="Sort assets"
                    >
                        <option value="newest">Newest first</option>
                        <option value="oldest">Oldest first</option>
                        <option value="name">Name A–Z</option>
                    </select>

                </div>

                {/* CHANGED: Display filtered results */}
                <div className="asset-results-info">
                    Showing {filteredAssets.length} of {assets.length} assets
                </div>

                {isLoading ? (
                    <p className="asset-empty-message">
                        Loading assets...
                    </p>
                ) : assets.length === 0 ? (
                    <p className="asset-empty-message">
                        No assets added yet.
                    </p>
                ) : filteredAssets.length === 0 ? (
                    <p className="asset-empty-message">
                        No assets match "{searchTerm}".
                    </p>
                ) : (
                    <div className="asset-list">
                        {filteredAssets.map((asset) => (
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
