"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext"; // Ensure this path matches your folder structure
import { db, app } from "@/lib/firebase"; // Import 'app' to initialize storage
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// --- NEW IMPORTS FOR IMAGE HANDLING ---
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function AdminPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    // Existing State
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    // --- NEW STATE FOR FILE ---
    const [imageFile, setImageFile] = useState(null);

    // Initialize Storage
    const storage = getStorage(app);

    // Protect the route
    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading || !user) return <div className="p-10">Loading...</div>;

    // --- NEW FUNCTION TO HANDLE UPLOAD ---
    const uploadImage = async () => {
        if (!imageFile) return null;

        // Create a unique reference for the file (images/timestamp-filename)
        const storageRef = ref(storage, `images/${Date.now()}-${imageFile.name}`);

        // Upload the file
        await uploadBytes(storageRef, imageFile);

        // Get the URL to save in the database
        const url = await getDownloadURL(storageRef);
        return url;
    };

    // --- MODIFIED SUBMIT HANDLER ---
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // 1. Upload image first (if one exists)
            const imageUrl = await uploadImage();

            // 2. Save data to Firestore (including the new image URL)
            await addDoc(collection(db, "posts"), {
                title: title,
                content: content,
                imageUrl: imageUrl || "", // Save URL or empty string if no image
                createdAt: serverTimestamp(),
            });

            // Reset form
            setTitle("");
            setContent("");
            setImageFile(null);
            alert("Post created successfully!");

        } catch (error) {
            console.error("Error adding document: ", error);
            alert("Error creating post");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-10">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    placeholder="Post Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-3 rounded"
                    required
                />

                <textarea
                    placeholder="Post Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="border p-3 rounded h-32"
                    required
                />

                {/* --- NEW INPUT FOR FILE --- */}
                <div className="border p-3 rounded bg-gray-50">
                    <label className="block mb-2 text-sm font-bold text-gray-700">Upload Image</label>
                    <input
                        type="file"
                        onChange={(e) => setImageFile(e.target.files[0])}
                        className="w-full"
                        accept="image/*" // Optional: limits selection to images only
                    />
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
                >
                    Publish Post
                </button>
            </form>
        </div>
    );
}