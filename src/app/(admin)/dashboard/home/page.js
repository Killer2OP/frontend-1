"use client";

import { useEffect, useState } from "react";
import { upsertContentNext } from "@/app/(admin)/utils/api";

const DEFAULT_HOME = {
  title: "",
  subtitle: "",
  description: "",
  videoUrl: ""
};

export default function HomeEditor() {
  const [data, setData] = useState(DEFAULT_HOME);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [uploadingImages, setUploadingImages] = useState({});
  const [hasLoaded, setHasLoaded] = useState(false);
  // Other sections
  const [about, setAbout] = useState({
    heading: "About Us",
    description: "",
    yearsTitle: "35+",
    yearsSubtitle: "years of Business Excellence",
    establishedLabel: "Established in",
    establishedYear: "1989",
    projectsCount: "250+",
    projectsLabel: "National and State Projects",
  });
  const [industries, setIndustries] = useState([]); // [{image,title,href}]
  const [technology, setTechnology] = useState([]); // [{BlogLink,BlogImg,BlogTitle,BlogDate,BlogDesc,BlogBtn}]
  const [products, setProducts] = useState([]); // [{ProjectLink,ProjectImg,ProjectTitle}]
  const [contacts, setContacts] = useState({
    address: "Shivananda Marketing Pvt. Ltd., NDG Cella, 11702/3,\nGT Road, Block 25, Shakti Nagar, Delhi - 110007\nDelhi, 110007",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.2159595874245!2d77.1969581!3d28.683185800000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfda659f0c013%3A0x4e338402ca192f01!2sNDG%20Cella%20Corporate!5e0!3m2!1sen!2sin!4v1745326872870!5m2!1sen!2sin"
  });

  useEffect(() => {
    if (hasLoaded) return; // Prevent double execution in StrictMode

    async function load() {
      try {
        // Load Hero
        await fetchSection("hero", (content) => setData(content || DEFAULT_HOME));

        // Load About
        await fetchSection("about", (content) => setAbout(prev => ({ ...prev, ...content })), about);

        // Load Industries
        await fetchSection("industries", setIndustries, [], true);

        // Load Technology
        await fetchSection("technology", setTechnology, [], true);

        // Load Products
        await fetchSection("products", setProducts, [], true);

        // Load Contacts
        await fetchSection("contacts", setContacts, contacts);
      } catch (error) {
        console.error('Error loading sections:', error);
      }
      setHasLoaded(true);
      setLoading(false);
    }
    load();
  }, [hasLoaded]);

  const setField = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const setContactsField = (key, value) => setContacts((c) => ({ ...c, [key]: value }));

  // Generic function to fetch any content section
  const fetchSection = async (section, setter, defaultValue = null, useItems = false) => {
    try {
      const res = await fetch(`/api/content/${section}/home`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        const content = json?.content || {};
        setter(useItems ? content.items || defaultValue : content || defaultValue);
      }
    } catch (error) {
      console.error(`Error fetching ${section}:`, error);
    }
  };

  // Generic function to save any content section
  const saveContent = async (section, content, title = "", successMessage) => {
    setSaving(true);
    setMessage("");
    try {
      await upsertContentNext({
        section,
        pageType: "home",
        content,
        ...(title ? { title } : {})
      });
      setMessage(successMessage);
      if (typeof window !== 'undefined') {
        window.alert(successMessage);
      }
    } catch (e) {
      setMessage(`Failed to save ${section}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleVideoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('video/')) {
      alert('Please select a video file');
      return;
    }

    // Validate file size (100MB limit)
    if (file.size > 100 * 1024 * 1024) {
      alert('Video file must be less than 100MB');
      return;
    }

    try {
      setUploadingVideo(true);

      const formData = new FormData();
      formData.append('video', file);

      // Use the Next.js API route for video uploads instead of direct backend call
      const response = await fetch('/api/upload/video', {
        method: 'POST',
        body: formData,
        credentials: 'include', // Include cookies for authentication if needed
      });

      const result = await response.json();

      if (result.success) {
        setData({
          ...data,
          videoUrl: result.videoUrl
        });
        alert('Video uploaded successfully');
      } else {
        alert('Upload failed');
      }
    } catch (error) {
      console.error('Video upload error:', error);
      alert('Failed to upload video');
    } finally {
      setUploadingVideo(false);
      // Reset file input
      event.target.value = '';
    }
  };

  const handleImageUpload = async (event, section, itemIndex, field) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB limit for images)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image file must be less than 5MB');
      return;
    }

    try {
      setUploadingImages(prev => ({ ...prev, [`${section}-${itemIndex}-${field}`]: true }));

      const formData = new FormData();
      formData.append('image', file);

      // Use the Next.js API route for image uploads instead of direct backend call
      const response = await fetch('/api/upload/image', {
        method: 'POST',
        body: formData,
        // Important: Don't set Content-Type header, let the browser set it with the correct boundary
        credentials: 'include', // Include cookies for authentication if needed
      });

      const result = await response.json();

      if (result.success) {
        // Update the specific item in the array
        const updateItemInArray = (array, setArray) => {
          const updatedArray = [...array];
          if (updatedArray[itemIndex]) {
            updatedArray[itemIndex] = { ...updatedArray[itemIndex], [field]: result.imageUrl };
            setArray(updatedArray);
          }
        };

        switch (section) {
          case 'industries':
            updateItemInArray(industries, setIndustries);
            break;
          case 'technology':
            updateItemInArray(technology, setTechnology);
            break;
          case 'products':
            updateItemInArray(products, setProducts);
            break;
        }

        alert('Image uploaded successfully');
      } else {
        alert('Upload failed');
      }
    } catch (error) {
      console.error('Image upload error:', error);
      alert('Failed to upload image');
    } finally {
      setUploadingImages(prev => ({ ...prev, [`${section}-${itemIndex}-${field}`]: false }));
      // Reset file input
      event.target.value = '';
    }
  };
  const saveHero = () => saveContent("hero", data, "Home Hero", "Hero saved successfully");
  const saveAboutSection = () => saveContent("about", about, "About Section", "About section saved successfully");
  const saveIndustriesSection = () => saveContent("industries", { items: industries }, "Industries", "Industries saved successfully");
  const saveTechnologySection = () => saveContent("technology", { items: technology }, "Technology", "Technology saved successfully");
  const saveProductsSection = () => saveContent("products", { items: products }, "Products", "Products saved successfully");
  const saveContactsSection = () => saveContent("contacts", contacts, "Address Section", "Address section saved successfully");

  // Generic Array Manager Component for Industries, Technology, and Products
  const ArrayManager = ({ title, items, setItems, fields, addButtonText, itemTemplate, gridCols = "grid-cols-1 md:grid-cols-4" }) => {
    const updateItem = (index, field, value) => {
      const updatedItems = [...items];
      updatedItems[index] = { ...updatedItems[index], [field]: value };
      setItems(updatedItems);
    };

    const removeItem = (index) => {
      setItems(items.filter((_, i) => i !== index));
    };

    const addItem = () => {
      setItems([...items, itemTemplate]);
    };

    const renderField = (field, item, index, section) => {
      const isImageField = field.key.toLowerCase().includes('image') || field.key.toLowerCase().includes('img');
      const uploadKey = `${section}-${index}-${field.key}`;
      const isUploading = uploadingImages[uploadKey];

      if (isImageField) {
        return (
          <div key={field.key}>
            <div className="flex gap-2 mb-2">
              <input
                className="flex-1 p-2 border rounded"
                placeholder={field.placeholder}
                value={item[field.key] || ''}
                onChange={(e) => updateItem(index, field.key, e.target.value)}
              />
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, section, index, field.key)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                <button
                  type="button"
                  className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${
                    isUploading ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                  disabled={isUploading}
                >
                  {isUploading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </div>
            {item[field.key] && (
              <div className="mt-2">
                <img
                  src={item[field.key]}
                  alt="Preview"
                  className="h-24 object-cover rounded-md"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>
        );
      }

      return (
        <input
          key={field.key}
          className="w-full p-2 border rounded"
          placeholder={field.placeholder}
          value={item[field.key] || ''}
          onChange={(e) => updateItem(index, field.key, e.target.value)}
        />
      );
    };

    return (
      <div className="p-4">
        {items.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-4">No {title.toLowerCase()} configured yet.</p>
            <p className="text-sm">Click "Add Row" to add your first {title.toLowerCase()} item.</p>
          </div>
        ) : (
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Current {title.toLowerCase()} ({items.length} items):</p>
            {items.map((item, idx) => (
              <div className={`grid ${gridCols} gap-2 mb-2 p-3 border rounded bg-gray-50`} key={idx}>
                {fields.map((field) => renderField(field, item, idx, title.toLowerCase()))}
                <div className="flex gap-2">
                  <button
                    className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    onClick={() => removeItem(idx)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        <button
          className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          onClick={addItem}
        >
          Add Row
        </button>
      </div>
    );
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Home Content</h1>

      <details className="border rounded-lg my-3 bg-white" open>
        <summary className="px-4 py-3 cursor-pointer font-semibold">Hero</summary>
        <div className="p-4">
        <label className="block font-semibold mt-3 mb-1">Title</label>
        <input
          className="w-full p-2 border rounded"
          value={data.title}
          onChange={(e) => setField("title", e.target.value)}
          placeholder="Hero title"
        />
        <label className="block font-semibold mt-3 mb-1">Subtitle</label>
        <input
          className="w-full p-2 border rounded"
          value={data.subtitle}
          onChange={(e) => setField("subtitle", e.target.value)}
          placeholder="Hero subtitle"
        />
        <label className="block font-semibold mt-3 mb-1">Description</label>
        <textarea
          className="w-full h-48 p-2 mt-3 border rounded"
          value={data.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="Hero description"
        />

        <label className="block font-semibold mt-3 mb-1">Background Video URL</label>
        <div className="flex gap-2 mb-2">
          <input
            className="flex-1 p-2 border rounded"
            value={data.videoUrl || ''}
            onChange={(e) => setField("videoUrl", e.target.value)}
            placeholder="Video URL (leave empty for default background)"
          />
          <div className="relative">
            <input
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploadingVideo}
            />
            <button
              type="button"
              className={`px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 ${
                uploadingVideo ? 'opacity-75 cursor-not-allowed' : ''
              }`}
              disabled={uploadingVideo}
            >
              {uploadingVideo ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </div>

        {data.videoUrl && (
          <div className="mt-2">
            <video
              src={data.videoUrl}
              className="h-24 object-cover rounded-md"
              controls
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                if (parent && !parent.querySelector('.video-preview-fallback')) {
                  const fallback = document.createElement('div');
                  fallback.className = 'video-preview-fallback h-24 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-sm';
                  fallback.textContent = 'Video preview not available';
                  parent.appendChild(fallback);
                }
              }}
            />
          </div>
        )}

        <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" disabled={saving} onClick={saveHero}>
          {saving ? "Saving..." : "Save Hero"}
        </button>
        </div>
      </details>

      <details className="border rounded-lg my-3 bg-white">
        <summary className="px-4 py-3 cursor-pointer font-semibold">About</summary>
        <div className="p-4">
        <label className="block font-semibold mt-3 mb-1">Heading</label>
        <input className="w-full p-2 border rounded" value={about.heading} onChange={(e)=>setAbout({...about, heading: e.target.value})} />
        <label className="block font-semibold mt-3 mb-1">Description</label>
        <textarea className="w-full h-48 p-2 mt-3 border rounded" value={about.description} onChange={(e)=>setAbout({...about, description: e.target.value})} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold mt-3 mb-1">Years Title</label>
            <input className="w-full p-2 border rounded" value={about.yearsTitle} onChange={(e)=>setAbout({...about, yearsTitle: e.target.value})} />
          </div>
          <div>
            <label className="block font-semibold mt-3 mb-1">Years Subtitle</label>
            <input className="w-full p-2 border rounded" value={about.yearsSubtitle} onChange={(e)=>setAbout({...about, yearsSubtitle: e.target.value})} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold mt-3 mb-1">Established Label</label>
            <input className="w-full p-2 border rounded" value={about.establishedLabel} onChange={(e)=>setAbout({...about, establishedLabel: e.target.value})} />
          </div>
          <div>
            <label className="block font-semibold mt-3 mb-1">Established Year</label>
            <input className="w-full p-2 border rounded" value={about.establishedYear} onChange={(e)=>setAbout({...about, establishedYear: e.target.value})} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold mt-3 mb-1">Projects Count</label>
            <input className="w-full p-2 border rounded" value={about.projectsCount} onChange={(e)=>setAbout({...about, projectsCount: e.target.value})} />
          </div>
          <div>
            <label className="block font-semibold mt-3 mb-1">Projects Label</label>
            <input className="w-full p-2 border rounded" value={about.projectsLabel} onChange={(e)=>setAbout({...about, projectsLabel: e.target.value})} />
          </div>
        </div>
        <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" disabled={saving} onClick={saveAboutSection}>
          {saving ? "Saving..." : "Save About"}
        </button>
        </div>
      </details>

      <details className="border rounded-lg my-3 bg-white">
        <summary className="px-4 py-3 cursor-pointer font-semibold">Industries</summary>
        <ArrayManager
          title="Industries"
          items={industries}
          setItems={setIndustries}
          fields={[
            { key: 'image', placeholder: 'image URL' },
            { key: 'title', placeholder: 'title' },
            { key: 'href', placeholder: 'href' }
          ]}
          itemTemplate={{ image: '', title: '', href: '' }}
          gridCols="grid-cols-1 md:grid-cols-4"
        />
        <div className="p-4">
          <button
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={saving}
            onClick={saveIndustriesSection}
          >
            {saving ? 'Saving...' : 'Save Industries'}
          </button>
        </div>
      </details>

      <details className="border rounded-lg my-3 bg-white">
        <summary className="px-4 py-3 cursor-pointer font-semibold">Technology</summary>
        <ArrayManager
          title="Technology"
          items={technology}
          setItems={setTechnology}
          fields={[
            { key: 'BlogLink', placeholder: 'BlogLink' },
            { key: 'BlogImg', placeholder: 'BlogImg URL' },
            { key: 'BlogTitle', placeholder: 'BlogTitle' },
            { key: 'BlogDate', placeholder: 'BlogDate' },
            { key: 'BlogDesc', placeholder: 'BlogDesc' },
            { key: 'BlogBtn', placeholder: 'BlogBtn' }
          ]}
          itemTemplate={{ BlogLink: '', BlogImg: '', BlogTitle: '', BlogDate: '', BlogDesc: '', BlogBtn: 'Read More' }}
          gridCols="grid-cols-1 md:grid-cols-2"
        />
        <div className="p-4">
          <button
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={saving}
            onClick={saveTechnologySection}
          >
            {saving ? 'Saving...' : 'Save Technology'}
          </button>
        </div>
      </details>

      <details className="border rounded-lg my-3 bg-white">
        <summary className="px-4 py-3 cursor-pointer font-semibold">Products</summary>
        <ArrayManager
          title="Products"
          items={products}
          setItems={setProducts}
          fields={[
            { key: 'ProjectLink', placeholder: 'ProjectLink' },
            { key: 'ProjectImg', placeholder: 'ProjectImg URL' },
            { key: 'ProjectTitle', placeholder: 'ProjectTitle' }
          ]}
          itemTemplate={{ ProjectLink: '', ProjectImg: '', ProjectTitle: '' }}
          gridCols="grid-cols-1 md:grid-cols-4"
        />
        <div className="p-4">
          <button
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={saving}
            onClick={saveProductsSection}
          >
            {saving ? 'Saving...' : 'Save Products'}
          </button>
        </div>
      </details>

      <details className="border rounded-lg my-3 bg-white">
        <summary className="px-4 py-3 cursor-pointer font-semibold">Address Section</summary>
        <div className="p-4">
          <label className="block font-semibold mt-3 mb-1">Address</label>
          <textarea
            className="w-full h-40 p-2 mt-1 border rounded"
            value={contacts.address}
            onChange={(e) => setContactsField("address", e.target.value)}
            placeholder="Enter your office address"
          />

          <label className="block font-semibold mt-3 mb-1">Google Maps Embed URL</label>
          <input
            className="w-full p-2 border rounded"
            value={contacts.mapEmbedUrl}
            onChange={(e) => setContactsField("mapEmbedUrl", e.target.value)}
            placeholder="https://www.google.com/maps/embed?..."
          />

          <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" disabled={saving} onClick={saveContactsSection}>
            {saving ? "Saving..." : "Save Address Section"}
          </button>
        </div>
      </details>

      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
