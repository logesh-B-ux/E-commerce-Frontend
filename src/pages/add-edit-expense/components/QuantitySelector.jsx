import React from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuantitySelector = ({ quantity, onQuantityChange, error }) => {
  const handleIncrement = () => {
    const newQuantity = Math.max(0, quantity + 1);
    onQuantityChange(newQuantity);
  };

  const handleDecrement = () => {
    const newQuantity = Math.max(0, quantity - 1);
    onQuantityChange(newQuantity);
  };

  const handleInputChange = (e) => {
    const value = parseFloat(e?.target?.value) || 0;
    onQuantityChange(Math.max(0, value));
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">
        Quantity <span className="text-error">*</span>
      </label>
      
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          disabled={quantity <= 0}
          iconName="Minus"
          className="h-12 w-12 flex-shrink-0"
        />
        
        <div className="flex-1">
          <Input
            type="number"
            value={quantity}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            step="0.1"
            error={error}
            className="text-center text-lg font-semibold"
          />
        </div>
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleIncrement}
          iconName="Plus"
          className="h-12 w-12 flex-shrink-0"
        />
      </div>

      {error && (
        <p className="text-sm text-error mt-1">{error}</p>
      )}
    </div>
  );
};

export default QuantitySelector;