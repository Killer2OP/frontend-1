import React, { useState, useEffect } from 'react';

export default function BlogForm({ blog, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        bgImage: '',
        image: '',
        publishDate: '',
        overview: '',
        description: '',
        application: [{ title: '', description: '' }],
        challenges: [{ title: '', description: '' }],
        applications: [{ title: '', description: '' }],
        specifications: [{ title: '', value: '' }],
        images: [''],
        totalUsers: 0,
        isPublished: true,
        featured: false,
        metaTitle: '',
        metaDescription: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (blog) {
            setFormData({
                name: blog.name || '',
                slug: blog.slug || '',
                bgImage: blog.bgImage || '',
                image: blog.image || '',
                publishDate: blog.publishDate || '',
                overview: blog.overview || '',
                description: blog.description || '',
                application: blog.application || [{ title: '', description: '' }],
                challenges: blog.challenges || [{ title: '', description: '' }],
                applications: blog.applications || [{ title: '', description: '' }],
                specifications: blog.specifications || [{ title: '', value: '' }],
                images: blog.images || [''],
                totalUsers: blog.totalUsers || 0,
                isPublished: blog.isPublished !== undefined ? blog.isPublished : true,
                featured: blog.featured || false,
                metaTitle: blog.metaTitle || '',
                metaDescription: blog.metaDescription || ''
            });
        }
    }, [blog]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleArrayChange = (index, field, value, arrayName) => {
        setFormData(prev => ({
            ...prev,
            [arrayName]: prev[arrayName].map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            )
        }));
    };

    const addArrayItem = (arrayName) => {
        const newItem = arrayName === 'specifications'
            ? { title: '', value: '' }
            : { title: '', description: '' };

        setFormData(prev => ({
            ...prev,
            [arrayName]: [...prev[arrayName], newItem]
        }));
    };

    const removeArrayItem = (index, arrayName) => {
        setFormData(prev => ({
            ...prev,
            [arrayName]: prev[arrayName].filter((_, i) => i !== index)
        }));
    };

    const handleImageChange = (index, value) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.map((img, i) => i === index ? value : img)
        }));
    };

    const addImage = () => {
        setFormData(prev => ({
            ...prev,
            images: [...prev.images, '']
        }));
    };

    const removeImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const blogData = {
                ...formData,
                publishDate: formData.publishDate || new Date().toISOString().split('T')[0]
            };

            await onSave(blogData);
        } catch (error) {
            console.error('Error saving blog:', error);
            alert('Error saving blog');
        } finally {
            setLoading(false);
        }
    };

    const generateSlug = () => {
        const slug = formData.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
        setFormData(prev => ({ ...prev, slug }));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {blog ? 'Edit Blog' : 'Create New Blog'}
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter blog name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Slug *
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    name="slug"
                                    value={formData.slug}
                                    onChange={handleChange}
                                    required
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="blog-url-slug"
                                />
                                <button
                                    type="button"
                                    onClick={generateSlug}
                                    className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                                >
                                    Generate
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Background Image URL
                            </label>
                            <input
                                type="text"
                                name="bgImage"
                                value={formData.bgImage}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="https://example.com/bg-image.jpg"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Main Image URL
                            </label>
                            <input
                                type="text"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="https://example.com/main-image.jpg"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Publish Date
                            </label>
                            <input
                                type="date"
                                name="publishDate"
                                value={formData.publishDate}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Total Users
                            </label>
                            <input
                                type="number"
                                name="totalUsers"
                                value={formData.totalUsers}
                                onChange={handleChange}
                                min="0"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Overview *
                        </label>
                        <textarea
                            name="overview"
                            value={formData.overview}
                            onChange={handleChange}
                            rows={3}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Brief overview of the blog"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={6}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Detailed description"
                        />
                    </div>

                    {/* Applications Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Applications
                        </label>
                        {formData.applications.map((app, index) => (
                            <div key={index} className="border border-gray-300 rounded-md p-4 mb-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Application Title"
                                        value={app.title}
                                        onChange={(e) => handleArrayChange(index, 'title', e.target.value, 'applications')}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Application Description"
                                        value={app.description}
                                        onChange={(e) => handleArrayChange(index, 'description', e.target.value, 'applications')}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {formData.applications.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem(index, 'applications')}
                                        className="mt-2 text-red-600 hover:text-red-900"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => addArrayItem('applications')}
                            className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                            Add Application
                        </button>
                    </div>

                    {/* Challenges Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Challenges
                        </label>
                        {formData.challenges.map((challenge, index) => (
                            <div key={index} className="border border-gray-300 rounded-md p-4 mb-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Challenge Title"
                                        value={challenge.title}
                                        onChange={(e) => handleArrayChange(index, 'title', e.target.value, 'challenges')}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Challenge Description"
                                        value={challenge.description}
                                        onChange={(e) => handleArrayChange(index, 'description', e.target.value, 'challenges')}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {formData.challenges.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem(index, 'challenges')}
                                        className="mt-2 text-red-600 hover:text-red-900"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => addArrayItem('challenges')}
                            className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                            Add Challenge
                        </button>
                    </div>

                    {/* Specifications Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Specifications
                        </label>
                        {formData.specifications.map((spec, index) => (
                            <div key={index} className="border border-gray-300 rounded-md p-4 mb-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Specification Title"
                                        value={spec.title}
                                        onChange={(e) => handleArrayChange(index, 'title', e.target.value, 'specifications')}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Specification Value"
                                        value={spec.value}
                                        onChange={(e) => handleArrayChange(index, 'value', e.target.value, 'specifications')}
                                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {formData.specifications.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem(index, 'specifications')}
                                        className="mt-2 text-red-600 hover:text-red-900"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => addArrayItem('specifications')}
                            className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                            Add Specification
                        </button>
                    </div>

                    {/* Images Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Additional Images
                        </label>
                        {formData.images.map((img, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    placeholder="Image URL"
                                    value={img}
                                    onChange={(e) => handleImageChange(index, e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                {formData.images.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={addImage}
                            className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                            Add Image
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Meta Title
                            </label>
                            <input
                                type="text"
                                name="metaTitle"
                                value={formData.metaTitle}
                                onChange={handleChange}
                                maxLength={60}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="SEO title"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Meta Description
                            </label>
                            <input
                                type="text"
                                name="metaDescription"
                                value={formData.metaDescription}
                                onChange={handleChange}
                                maxLength={160}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="SEO description"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="isPublished"
                                checked={formData.isPublished}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-900">
                                Published
                            </label>
                        </div>

                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="featured"
                                checked={formData.featured}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-900">
                                Featured
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : (blog ? 'Update Blog' : 'Create Blog')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
