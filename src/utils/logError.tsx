import { doc, setDoc } from 'firebase/firestore';
import { firestore } from '@Evolui/firebase/config';
import { notify } from 'react-native-notificated';

/**
 * Registra un error o mensaje en Firestore en la colección 'errorLogs'.
 * @param {string} errorDescription Descripción o contexto del error.
 * @param {any} errorInfo Información del error que puede ser un objeto Error, un string, un objeto, etc.
 */
export const logErrorToFirestore = async (errorDescription: string, errorInfo: any) => {
  try {
    const docRef = doc(firestore, 'errorLogs', `${new Date().toISOString()}-${Math.random()}`);
    const errorMessage = errorInfo instanceof Error ? errorInfo.message : JSON.stringify(errorInfo);
    const errorStack = errorInfo instanceof Error ? errorInfo.stack : 'No stack trace available';

    const errorData = {
      timestamp: new Date(),
      errorDescription,
      errorMessage,
      errorStack,
    };

    await setDoc(docRef, errorData);

    // notify('info', {
    //   params: {
    //     style: { multiline: 100 },
    //     title: 'ERROR LOGGED Firestore',
    //     description: 'Error registrado: ' + errorDescription,
    //   },
    // });
    
    console.info('Error logged to Firestore:', errorData.errorDescription);
  } catch (logError) {
    console.error('Failed to log error to Firestore:', logError, errorDescription);

    // notify('info', {
    //   params: {
    //     style: { multiline: 100 },
    //     title: 'LOGGING ERROR Firestore',
    //     description: 'Error no registrado:' + logError,
    //   },
    // });
  }
};
