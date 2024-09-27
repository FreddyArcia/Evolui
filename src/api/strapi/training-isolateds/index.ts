const API_URL = 'https://evolui.raceland-sa.com/api/training-isolateds';

// Función para obtener todos los training-isolateds
export const getTrainingIsolateds = async (): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}?populate=deep,10`);
    if (!response.ok) {
      throw new Error('Error fetching training isolateds');
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error(error);
    throw new Error(`Error fetching training isolateds: ${error.message}`);
  }
};

// Función para obtener un training-isolated por ID
export const getTrainingIsolatedById = async (id: number): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/${id}?populate=deep,10`);
    if (!response.ok) {
      throw new Error('Error fetching training isolated by ID');
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error(error);
    throw new Error(`Error fetching training isolated by ID: ${error.message}`);
  }
};

// Función para actualizar un training-isolated
export const updateTrainingIsolated = async (id: number, data: any): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Error updating training isolated');
    }
    const updatedData = await response.json();
    return updatedData;
  } catch (error: any) {
    console.error(error);
    throw new Error(`Error updating training isolated: ${error.message}`);
  }
};
