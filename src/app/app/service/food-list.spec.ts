import { TestBed } from '@angular/core/testing';

import { FoodListCom } from './food-list';

describe('FoodList', () => {
  let service: FoodListCom;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoodListCom);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
