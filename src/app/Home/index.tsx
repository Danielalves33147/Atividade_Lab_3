import { View, Image, FlatList, Text } from 'react-native';
import { useState } from 'react';

import { Button } from "@/components/Button";
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { Item } from '@/types/Item';
import { ShoppingItem } from '@/components/ShoppingItem';

import { FilterStatus } from '@/types/FilterStatus';

import { styles } from './styles';


export function Home() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState(FilterStatus.PENDING);

  function handleAdd() {
  if(!item.trim()) {
    return;
  }
  const newItem = {
    id: String(new Date().getTime()),
    name: item.trim(),
    status: FilterStatus.PENDING
  }
  setItems(prevState => [...prevState, newItem]);
  setItem("");
  }

  function handleToggleStatus(id: string) {
    setItems(prevState => 
      prevState.map(item =>
        item.id === id
          ? { ...item, status: item.status === FilterStatus.PENDING ? FilterStatus.DONE : FilterStatus.PENDING }
          : item
      )
    );
  }

  function handleRemove(id: string) {
    setItems(prevState => prevState.filter(item => item.id !== id));
  }

  const filteredItems = items.filter(item => item.status === filter);
  

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/logo.png")}
        style={styles.logo}
      />

      <View style={styles.form}>
        <Input
          placeholder='O que você precisa'
          value={item}
          onChangeText={setItem}
        />

        <Button title="Adicionar" 
          activeOpacity={0.2} onPress={handleAdd} />
      </View>

      <View style={styles.content}>
        <View style={styles.filters}>
          <Filter
            status={FilterStatus.PENDING}
            isActive={filter === FilterStatus.PENDING}
            onPress={() => setFilter(FilterStatus.PENDING)}
          />

          <Filter
            status={FilterStatus.DONE}
            isActive={filter === FilterStatus.DONE}
            onPress={() => setFilter(FilterStatus.DONE)}
          />
        </View>

          <FlatList
            data={filteredItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ShoppingItem
                item={item}
                onToggleStatus={() => handleToggleStatus(item.id)}
                onRemove={() => handleRemove(item.id)}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
            ListEmptyComponent={() => (
              <Text style={styles.empty}>
                {filter === FilterStatus.PENDING
                  ? "Nenhum item pendente."
                  : "Nenhum item comprado."}
              </Text>
            )}
          />
      </View>
      
    </View>
  );
}