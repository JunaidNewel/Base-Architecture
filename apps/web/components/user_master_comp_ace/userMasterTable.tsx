import React from 'react';
import { GenericTable } from '@/Utils/GenericTable';

interface UserMasterTableProps {
  tableProps: any;
  loading?: boolean;
}

const UserMasterTable: React.FC<UserMasterTableProps> = ({
  tableProps,
  loading = false
}) => (
  <div className="w-full py-4">
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
      <div className="w-full table-container">
        <GenericTable page={tableProps} />
      </div>
    </div>
  </div>
);

export default UserMasterTable;