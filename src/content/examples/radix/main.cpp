#include <iostream>
#include <vector>

void radixSort(std::vector<int>& a) {
    // Use nonnegative integers.
    int largest = 0;
    for (int value : a) {
        if (value > largest) largest = value;
    }
    for (long long place = 1; place <= largest; place *= 10) {
        std::vector<int> buckets[10];
        for (int value : a) {
            int digit = (value / place) % 10;
            buckets[digit].push_back(value);
        }
        int i = 0;
        for (const auto& bucket : buckets) {
            for (int value : bucket) {
                a[i++] = value;
            }
        }
    }
}

int main() {
    std::vector<int> values = {21, 13, 12, 22};
    radixSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
