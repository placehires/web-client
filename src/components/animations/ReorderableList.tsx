import { motion } from "framer-motion";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Position, useMeasurePosition, usePositionReorder } from "../../hooks/animationHooks";

type ReorderableItemProps = {
  index: number;
  updatePosition: (index: number, position: Position) => void;
  updateOrder: (index: number, dragOffset: number) => void;
  children?: React.ReactNode;
  className?: string;
  // Defaults to 1, 1 (doesn't scale)
  scale?: {
    hover: number;
    tap: number;
  };
  constraintRef: React.MutableRefObject<any>;
  length: number;
};

const ReorderableItem: React.FC<ReorderableItemProps> = ({
  index,
  updatePosition,
  updateOrder,
  children,
  className,
  scale = {
    hover: 1,
    tap: 1
  },
  length,
  constraintRef
}) => {
  const [isDragging, setDragging] = useState(false);
  const [layout, setLayout] = useState(true);

  const ref = useMeasurePosition((pos) => updatePosition(index, pos));

  useEffect(() => {
    setLayout(false);
    setTimeout(() => setLayout(true), 50);
  }, [length]);

  return (
    <motion.li
      className={className}
      ref={ref}
      layout={layout}
      initial={false}
      style={{
        zIndex: isDragging ? 3 : 1
      }}
      dragConstraints={constraintRef}
      whileHover={{
        scale: scale.hover,
        boxShadow: "0px 3px 3px rgba(0,0,0,0.15)"
      }}
      whileTap={{
        scale: scale.tap,
        boxShadow: "0px 5px 5px rgba(0,0,0,0.1)"
      }}
      drag="y"
      dragMomentum={false}
      onDragStart={() => setDragging(true)}
      onDragEnd={() => setDragging(false)}
      onViewportBoxUpdate={(_viewportBox, delta) => {
        isDragging && updateOrder(index, delta.y.translate);
      }}
    >
      {children}
    </motion.li>
  );
};

type Item<K> = { id: K; node: React.ReactNode };

export type ReorderableListProps<K> = {
  items: Item<K>[];
  className?: string;
  itemClassName?: string;
  onChange?: (items: Item<K>[]) => void;
};

const ReorderableList = <K extends string | number>({
  items,
  itemClassName,
  className,
  onChange
}: ReorderableListProps<K>) => {
  const [order, updatePosition, updateOrder] = usePositionReorder(items);
  const constraintRef = useRef(null);

  useEffect(() => {
    if (onChange) onChange(order);
  }, [order]);

  return (
    <ul
      ref={constraintRef}
      className={className}
      style={{
        listStyleType: "none",
        margin: 0,
        padding: 0,
        overflowY: "hidden"
      }}
    >
      {order.map((item, index) => (
        <ReorderableItem
          className={itemClassName}
          key={item.id}
          children={item.node}
          index={index}
          updatePosition={updatePosition}
          updateOrder={updateOrder}
          constraintRef={constraintRef}
          length={order.length}
        />
      ))}
    </ul>
  );
};

export default ReorderableList;
