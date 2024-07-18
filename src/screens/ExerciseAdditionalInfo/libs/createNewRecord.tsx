import { createRecord } from '@Evolui/api/firestore/records';
import { RecordData } from '@Evolui/api/firestore/records/type';

export const createNewRecord = async (
  recordData: RecordData,
  user_uuid: string
): Promise<RecordData | null> => {
  try {
    const createResponse = await createRecord(recordData, user_uuid);
    if (createResponse) {
      return recordData;
    } else {
      return null;
    }
  } catch (error) {
    console.error('[createNewRecord] Error:', error);
    return null;
  }
};
