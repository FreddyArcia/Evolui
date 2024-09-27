const API_URL = 'https://evolui.raceland-sa.com/api/programs';

// Function to obtain all programs
export const getPrograms = async (): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}?populate=deep,10`);
    if (!response.ok) {
      throw new Error('Error fetching programs');
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error(error);
    throw new Error(`Error fetching programs: ${error.message}`);
  }
};

// Function to obtain a program by its ID
export const getProgramById = async (id: number): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/${id}?populate=deep,10`);
    if (!response.ok) {
      throw new Error('Error fetching program by ID');
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error(error);
    throw new Error(`Error fetching program by ID: ${error.message}`);
  }
};

// Function to update a program
export const updateProgram = async (id: number, data: any): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Error updating program');
    }
    const updatedData = await response.json();
    return updatedData;
  } catch (error: any) {
    console.error(error);
    throw new Error(`Error updating program: ${error.message}`);
  }
};
