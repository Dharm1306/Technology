import React from 'react';
import Modal from '../common/Modal';

const AdminModal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-3xl' }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth={maxWidth}>
    {children}
  </Modal>
);

export default AdminModal;
