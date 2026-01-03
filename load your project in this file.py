# # def find_smallest(arr):
# #     smallest = arr[0]
# #     smallest_index = 0
# #     for i in range(1, len(arr)):
# #         if arr[i] < smallest:
# #             smallest = arr[i]
# #             smallest_index = i
# #     return smallest_index
    
# # def selection_sort(arr):
# #     new_arr = []
# #     for i in range(len(arr)):
# #         smallest_index = find_smallest(arr)
# #         new_arr.append(arr.pop(smallest_index))
# #     return new_arr
    
# # # # print(selection_sort([5, 3, 6, 2, 10]))

# # # from turtle import reset
# # # from unittest import result







# # a = 'hello'
# # # b = []
# # # # for i in range(len(a)):
# # # #     b.append(a[i])


# # # pos = int (input('Enter position: '))

# # # b = a[pos]
# # # print(b)





# from random import randint
# arr = [randint(0,100)for i  in range(1,101)]
# #first variant
# def odd_even():
#     odd = []
#     even = []
#     for i in arr:
#         if i % 2 == 1:
#             odd.append(i)
#         else:
#             even.append(i)
#     return odd+even
# print(odd_even())

# # method 2
# def odd_ev():
#     for i in range(len(arr)):
#         for j in arr:
#             if j % 2 == 0:
#                arr[-1] = j
#                arr[i] = arr[-1]
#     return arr

# print(odd_ev())

# method 3
from collections import Counter 
from random import randint
arr = [randint(1,100) for i in range(1,101)]
def odd_ev():
    for i in arr:
        if i % 2 == 1:
            arr.remove(i)
            arr.append(i)
    return arr

print(odd_ev())
            
def mode(arr):
    counts = Counter(arr)
    max_freq = max(counts.values())
    return [val for val, freq in counts.items() if freq == max_freq]












