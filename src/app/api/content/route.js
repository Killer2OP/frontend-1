import { NextResponse } from 'next/server';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
const api = axios.create({ baseURL: API_BASE_URL });

function handleError(error, action) {
    const status = error.response?.status || 500;
    const message =
        error.response?.data?.error ||
        `Failed to ${action}`;
    console.error(`${action} error:`, error.message);
    return NextResponse.json({ error: message }, { status });
}

export async function GET() {
    try {
        const { data } = await api.get('/api/content/public');
        return NextResponse.json(data);
    } catch (error) {
        return handleError(error, 'fetch content');
    }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const authHeader = request.headers.get('authorization');
    
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'}/api/content`,
      body,
      authHeader ? { headers: { Authorization: authHeader } } : undefined
    );
    
    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Error saving content:', error);
    return NextResponse.json(
      { error: 'Failed to save content' },
      { status: error.response?.status || 500 }
    );
  }
}